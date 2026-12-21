import { z } from "zod";
import { AiError, consumeCredit as consume, generateJson, recordUsage } from "@/lib/ai";
import { threeWayMatch } from "@/lib/match";

type Ctx = Awaited<ReturnType<typeof consume>>;
const notify = (c: Ctx, title: string, body: string, href: string) => c.sb.from("ss_notifications").insert({ user_id: c.user.id, title, body, href });
const SYS = "You are a senior procurement analyst assisting a buyer. Be precise, concise and practical. Never invent facts that are not in the provided input; if information is missing, say so. Respond only with JSON matching the requested shape.";
const must = <T,>(v: T | null | undefined, what: string): T => { if (!v) throw new AiError(`${what} not found`, 404); return v; };

/** Checks the limit up front; the usage event is recorded only if the AI step succeeds. */
export async function run(action: string, body: any) {
  const h: { c: Ctx | null } = { c: null };
  const out = await dispatch(action, body, h);
  if (h.c) await recordUsage(h.c);
  return out;
}
async function dispatch(action: string, body: any, h: { c: Ctx | null }) {
  const consumeCredit = async (kind: string) => (h.c = await consume(kind));
  switch (action) {
    case "triage": {
      const c = await consumeCredit("triage");
      const r = must((await c.sb.from("ss_requests").select("*").eq("id", body.requestId).maybeSingle()).data, "Request");
      const S = z.object({ category: z.string(), urgency: z.enum(["low", "medium", "high"]), route: z.enum(["quick_buy", "sourcing_event", "existing_contract", "needs_clarification"]), summary: z.string(), questions: z.array(z.string()).max(6) });
      const out = await generateJson(S, SYS, [{ text: `Triage this internal purchase request.\nReturn JSON: {"category": string, "urgency": "low|medium|high", "route": "quick_buy|sourcing_event|existing_contract|needs_clarification", "summary": string (one sentence), "questions": string[] (clarifying questions a buyer should ask, max 6)}.\nGuidance: route sourcing_event when estimated spend is 25000 or more.\nRequest title: ${r.title}\nDescription: ${r.description || "(none)"}\nEstimated spend (USD): ${r.estimated_spend}\nRequester: ${r.requester || "unknown"}` }]);
      await c.sb.from("ss_requests").update({ triage: out, category: r.category || out.category }).eq("id", r.id);
      return out;
    }
    case "questionnaire": {
      const c = await consumeCredit("questionnaire");
      const e = must((await c.sb.from("ss_sourcing_events").select("*").eq("id", body.eventId).maybeSingle()).data, "Event");
      const S = z.object({
        sections: z.array(z.object({ title: z.string(), questions: z.array(z.object({ text: z.string(), type: z.enum(["text", "yes_no", "number", "choice", "file"]) })).min(1) })).min(2).max(8),
        criteria: z.array(z.object({ name: z.string(), weight: z.number().min(0).max(100), description: z.string() })).min(3).max(8),
      });
      const out = await generateJson(S, SYS, [{ text: `Draft an RFP questionnaire and evaluation criteria.\nReturn JSON: {"sections":[{"title":string,"questions":[{"text":string,"type":"text|yes_no|number|choice|file"}]}],"criteria":[{"name":string,"weight":number,"description":string}]}.\nRules: criteria weights must total 100 and one criterion must be named exactly "Price". 4-6 sections, 3-6 questions each.\nEvent: ${e.title}\nCategory: ${e.category || "unspecified"}\nBudget (USD): ${e.budget}\nDescription: ${e.description || "(none)"}` }]);
      const total = out.criteria.reduce((s, x) => s + x.weight, 0) || 1;
      out.criteria = out.criteria.map((x) => ({ ...x, weight: Math.round((x.weight / total) * 100) }));
      if (!out.criteria.some((x) => x.name.toLowerCase() === "price")) throw new AiError("The AI response had no Price criterion. Please run it again.", 502);
      const diff = 100 - out.criteria.reduce((s, x) => s + x.weight, 0); out.criteria[0].weight += diff;
      await c.sb.from("ss_sourcing_events").update({ questionnaire: out.sections, criteria: out.criteria, status: "draft" }).eq("id", e.id);
      return out;
    }
    case "score": {
      const c = await consumeCredit("score_bids");
      const e = must((await c.sb.from("ss_sourcing_events").select("*").eq("id", body.eventId).maybeSingle()).data, "Event");
      if (!e.criteria?.length) throw new AiError("Generate the questionnaire and criteria first.", 400);
      const { data: bids } = await c.sb.from("ss_bids").select("*").eq("event_id", e.id);
      if (!bids || bids.length < 1) throw new AiError("Add at least one bid before scoring.", 400);
      const quality = (e.criteria as any[]).filter((x) => x.name.toLowerCase() !== "price");
      const S = z.object({ bids: z.array(z.object({ id: z.string(), scores: z.array(z.object({ criterion: z.string(), score: z.number().min(0).max(5), reason: z.string() })), comment: z.string() })) });
      const out = await generateJson(S, SYS, [{ text: `Score each supplier bid from 0 to 5 on each quality criterion, using only the bid text. If the bid text does not address a criterion, score it 0 and say so. Do not score price.\nReturn JSON {"bids":[{"id":string,"scores":[{"criterion":string,"score":number,"reason":string}],"comment":string (2 sentences max)}]}.\nCriteria: ${JSON.stringify(quality)}\nBids: ${JSON.stringify(bids.map((b: any) => ({ id: b.id, supplier: b.supplier_name, response: b.response_text || "" })))}` }]);
      // Deterministic maths: price score from price ratio; weighted total in code.
      const priced = bids.filter((b: any) => Number(b.price) > 0); const low = priced.length ? Math.min(...priced.map((b: any) => Number(b.price))) : 0;
      const priceCrit = (e.criteria as any[]).find((x) => x.name.toLowerCase() === "price");
      for (const b of bids as any[]) {
        const o = out.bids.find((x) => x.id === b.id);
        const per: Record<string, number> = {};
        let total = 0;
        for (const q of quality) { const s = o?.scores.find((x) => x.criterion.toLowerCase() === q.name.toLowerCase())?.score ?? 0; per[q.name] = s; total += (s / 5) * q.weight; }
        const priceScore = Number(b.price) > 0 && low > 0 ? low / Number(b.price) : 0;
        per["Price"] = Math.round(priceScore * 500) / 100; total += priceScore * (priceCrit?.weight ?? 0);
        await c.sb.from("ss_bids").update({ ai_score: Math.round(total * 10) / 10, ai_comment: o?.comment || "No AI comment returned.", criteria_scores: { scores: per, reasons: o?.scores ?? [] } }).eq("id", b.id);
      }
      await c.sb.from("ss_sourcing_events").update({ status: "evaluating" }).eq("id", e.id).neq("status", "awarded");
      return { scored: bids.length };
    }
    case "contract_summary": {
      const c = await consumeCredit("contract_summary");
      const k = must((await c.sb.from("ss_contracts").select("*").eq("id", body.contractId).maybeSingle()).data, "Contract");
      const parts = await contractParts(c, k);
      const S = z.object({ parties: z.array(z.string()), term: z.string(), value: z.string(), renewal: z.string(), payment_terms: z.string(), termination: z.string(), obligations: z.array(z.string()), risks: z.array(z.object({ issue: z.string(), clause: z.string(), severity: z.enum(["low", "medium", "high"]) })), start_date: z.string().nullable(), end_date: z.string().nullable(), auto_renew: z.boolean().nullable() });
      const out = await generateJson(S, SYS, [{ text: `Summarise this contract for a buyer. Quote clause numbers or short phrases in "clause". Use "Not stated" when absent. Dates must be ISO YYYY-MM-DD or null.\nReturn JSON {"parties":string[],"term":string,"value":string,"renewal":string,"payment_terms":string,"termination":string,"obligations":string[],"risks":[{"issue":string,"clause":string,"severity":"low|medium|high"}],"start_date":string|null,"end_date":string|null,"auto_renew":boolean|null}.` }, ...parts]);
      const iso = (d: string | null) => d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
      await c.sb.from("ss_contracts").update({ ai_summary: out, start_date: k.start_date || iso(out.start_date), end_date: k.end_date || iso(out.end_date), auto_renew: k.auto_renew || out.auto_renew || false }).eq("id", k.id);
      if (out.risks.some((r) => r.severity === "high")) await notify(c, `High-severity terms in "${k.title}"`, "The AI summary flagged contract terms that need a human review.", `/app/contracts/${k.id}`);
      return out;
    }
    case "contract_ask": {
      const q = String(body.question || "").trim(); if (q.length < 3 || q.length > 1000) throw new AiError("Enter a question (3 to 1000 characters).", 400);
      const c = await consumeCredit("contract_question");
      const k = must((await c.sb.from("ss_contracts").select("*").eq("id", body.contractId).maybeSingle()).data, "Contract");
      const parts = await contractParts(c, k);
      const S = z.object({ answer: z.string(), found: z.boolean(), citations: z.array(z.object({ quote: z.string(), location: z.string() })) });
      const out = await generateJson(S, SYS, [{ text: `Answer the question using ONLY the contract. Quote the exact supporting language in citations (verbatim, short). If the contract does not answer it, set found=false and explain.\nReturn JSON {"answer":string,"found":boolean,"citations":[{"quote":string,"location":string}]}.\nQuestion: ${q}` }, ...parts]);
      await c.sb.from("ss_contract_questions").insert({ user_id: c.user.id, contract_id: k.id, question: q, answer: out.answer, citations: out.citations });
      return out;
    }
    case "risk": {
      const c = await consumeCredit("risk");
      const s = must((await c.sb.from("ss_suppliers").select("*").eq("id", body.supplierId).maybeSingle()).data, "Supplier");
      const { data: all } = await c.sb.from("ss_suppliers").select("annual_spend,category");
      const total = (all || []).reduce((t: number, x: any) => t + Number(x.annual_spend || 0), 0);
      const share = total > 0 ? Number(s.annual_spend || 0) / total : 0;
      const S = z.object({ financial: z.number().min(0).max(100), operational: z.number().min(0).max(100), compliance: z.number().min(0).max(100), geographic: z.number().min(0).max(100), summary: z.string(), recommendations: z.array(z.string()).max(5), basis: z.string() });
      const out = await generateJson(S, SYS, [{ text: `Assess supplier risk from 0 (no risk) to 100 (severe) using only the record below plus general category and country knowledge. You have no live data about this company; do not claim you checked financial filings or news. In "basis" state in one sentence what the assessment is based on.\nReturn JSON {"financial":number,"operational":number,"compliance":number,"geographic":number,"summary":string (3 sentences),"recommendations":string[],"basis":string}.\nSupplier: ${JSON.stringify({ name: s.name, category: s.category, country: s.country, status: s.status, annual_spend_usd: s.annual_spend, website: s.website, buyer_notes: s.notes })}` }]);
      const concentration = Math.min(100, Math.round(share * 200)); // 50% of spend => 100
      const score = Math.round(out.financial * 0.3 + out.operational * 0.25 + out.compliance * 0.2 + out.geographic * 0.1 + concentration * 0.15);
      const level = score >= 60 ? "high" : score >= 35 ? "medium" : "low";
      const factors = { financial: out.financial, operational: out.operational, compliance: out.compliance, geographic: out.geographic, concentration, spend_share_pct: Math.round(share * 1000) / 10, recommendations: out.recommendations, basis: out.basis };
      await c.sb.from("ss_suppliers").update({ risk_score: score, risk_level: level, risk_summary: out.summary, risk_factors: factors, risk_assessed_at: new Date().toISOString() }).eq("id", s.id);
      if (level === "high") await notify(c, `High risk: ${s.name}`, `Risk score ${score}/100. Review the recommended actions.`, `/app/risk`);
      return { score, level, ...factors, summary: out.summary };
    }
  }
  throw new AiError("Unknown action", 404);
}

async function contractParts(c: Ctx, k: any) {
  if (k.file_path) {
    const { data, error } = await c.sb.storage.from("ss-contracts").download(k.file_path);
    if (error || !data) throw new AiError("Could not read the contract file from storage.", 502);
    const buf = Buffer.from(await data.arrayBuffer());
    if (buf.length > 15 * 1024 * 1024) throw new AiError("File too large for analysis (max 15 MB).", 413);
    if ((k.file_mime || "").includes("pdf")) return [{ inline_data: { mime_type: "application/pdf", data: buf.toString("base64") } }];
    return [{ text: `CONTRACT TEXT:\n${buf.toString("utf8").slice(0, 400000)}` }];
  }
  if (k.contract_text) return [{ text: `CONTRACT TEXT:\n${String(k.contract_text).slice(0, 400000)}` }];
  throw new AiError("This contract has no file or text to analyse.", 400);
}
