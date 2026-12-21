import { supabaseServer } from "@/lib/supabase/server";
import { PLANS, type PlanId } from "@/lib/plans";
import { z } from "zod";

const MODEL = () => process.env.GEMINI_MODEL || "gemini-2.0-flash";
export class AiError extends Error { constructor(m: string, public status = 400) { super(m); } }

/** Check the plan limit (usage is recorded by recordUsage() only after the AI step succeeds) against the user's plan. Throws AiError when over limit. */
export async function consumeCredit(kind: string) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) throw new AiError("Not signed in", 401);
  if (!process.env.GEMINI_API_KEY) throw new AiError("AI is not configured on this deployment (GEMINI_API_KEY missing).", 503);
  const { data: sub } = await sb.from("ss_subscriptions").select("plan,status,current_period_start").eq("user_id", user.id).maybeSingle();
  const plan = (sub?.status === "active" ? sub.plan : "trial") as PlanId;
  const limit = PLANS[plan].aiActions;
  let q = sb.from("ss_usage_events").select("id", { count: "exact", head: true }).eq("user_id", user.id);
  if (plan !== "trial") {
    const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
    q = q.gte("created_at", since.toISOString());
  }
  const { count } = await q;
  if ((count ?? 0) >= limit) throw new AiError(`You have used all ${limit} AI actions on the ${PLANS[plan].name} plan. Upgrade in Billing to continue.`, 402);
  return { sb, user, kind };
}

type Part = { text: string } | { inline_data: { mime_type: string; data: string } };
/** Calls Gemini and validates the JSON response with a zod schema. */
export async function generateJson<T>(schema: z.ZodType<T>, system: string, parts: Part[], jsonSchema?: object): Promise<T> {
  const key = process.env.GEMINI_API_KEY!;
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts }],
    generationConfig: { responseMimeType: "application/json", temperature: 0.2, ...(jsonSchema ? { responseSchema: jsonSchema } : {}) },
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL()}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body),
    });
    if (!r.ok) { if (attempt === 1 || r.status < 500) throw new AiError(`AI provider error (${r.status}).`, 502); continue; }
    const j = await r.json();
    const text = j?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("") ?? "";
    try { return schema.parse(JSON.parse(text)); } catch { if (attempt === 1) throw new AiError("The AI returned an invalid response. Please try again.", 502); }
  }
  throw new AiError("AI request failed", 502);
}
export const errResponse = (e: unknown) => {
  const m = e instanceof AiError ? e : new AiError(e instanceof Error ? e.message : "Unexpected error", 500);
  return Response.json({ error: m.message }, { status: m.status });
};

export async function recordUsage(c: { sb: any; user: { id: string }; kind: string }) { await c.sb.from("ss_usage_events").insert({ user_id: c.user.id, kind: c.kind }); }
