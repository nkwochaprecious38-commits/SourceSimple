export type PlanId = "trial" | "starter" | "professional" | "business";
export type Plan = {
  id: PlanId; name: string; price: number; tagline: string; link?: string;
  aiActions: number; suppliers: number; features: string[]; featured?: boolean;
};
export const PLANS: Record<PlanId, Plan> = {
  trial: { id: "trial", name: "Free trial", price: 0, tagline: "Try the workspace", aiActions: 5, suppliers: 5,
    features: ["5 AI actions in total", "Up to 5 suppliers", "All modules unlocked"] },
  starter: { id: "starter", name: "Starter", price: 47, tagline: "For a single buyer getting organised.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
    aiActions: 50, suppliers: 25,
    features: ["50 AI actions per month", "Up to 25 suppliers", "Intake, sourcing & supplier records", "Contract Q&A", "Invoice matching", "Email support"] },
  professional: { id: "professional", name: "Professional", price: 57, tagline: "For teams running sourcing every week.", featured: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PROFESSIONAL || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
    aiActions: 200, suppliers: 100,
    features: ["200 AI actions per month", "Up to 100 suppliers", "Everything in Starter", "AI bid scoring & comparison", "Supplier risk assessments", "Reporting & intelligence"] },
  business: { id: "business", name: "Business", price: 97, tagline: "For procurement functions at scale.",
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
    aiActions: 1000, suppliers: 100000,
    features: ["1,000 AI actions per month", "Unlimited suppliers", "Everything in Professional", "Priority support", "Early access to new agents"] },
};
export const PAID: PlanId[] = ["starter", "professional", "business"];
export const planByAmount = (cents: number): PlanId | null =>
  cents === 4700 ? "starter" : cents === 5700 ? "professional" : cents === 9700 ? "business" : null;
export function planLink(id: PlanId, userId?: string, email?: string) {
  const l = PLANS[id].link; if (!l) return "#";
  try {
    const u = new URL(/^https?:\/\//i.test(l) ? l : `https://${l}`);
    if (userId) u.searchParams.set("client_reference_id", userId);
    if (email) u.searchParams.set("prefilled_email", email);
    return u.toString();
  } catch { return l; }
}
