/** Deterministic three-way match. All arithmetic in integer cents to avoid float drift. */
export type MatchInput = { invoice: number; po: number | null; received: number | null; tolerancePct?: number; duplicate?: boolean };
export type MatchResult = { status: "matched" | "over_billed" | "under_received" | "no_po" | "duplicate"; verdict: string; diffPO: number | null; diffReceived: number | null; tolerancePct: number };
const c = (n: number) => Math.round(n * 100);
export function threeWayMatch({ invoice, po, received, tolerancePct = 2, duplicate }: MatchInput): MatchResult {
  const inv = c(invoice);
  const base = { tolerancePct, diffPO: po == null ? null : (inv - c(po)) / 100, diffReceived: received == null ? null : (inv - c(received)) / 100 };
  if (duplicate) return { ...base, status: "duplicate", verdict: "This invoice number already exists for this supplier. Likely duplicate." };
  if (po == null) return { ...base, status: "no_po", verdict: "No purchase order on file. Obtain a PO or approval before paying." };
  const tol = Math.round(c(po) * tolerancePct / 100);
  if (inv - c(po) > tol) return { ...base, status: "over_billed", verdict: `Invoice exceeds the purchase order by more than ${tolerancePct}%.` };
  if (received != null && inv - c(received) > tol) return { ...base, status: "under_received", verdict: "Invoice is higher than the value received. You may be paying for goods or services not yet delivered." };
  if (received == null) return { ...base, status: "under_received", verdict: "Receipt not recorded. Confirm delivery before paying." };
  return { ...base, status: "matched", verdict: `Invoice, purchase order and receipt agree within ${tolerancePct}%.` };
}
