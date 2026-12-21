import { run } from "@/lib/ai-actions";
import { errResponse } from "@/lib/ai";
export const maxDuration = 60;
export async function POST(req: Request, { params }: { params: Promise<{ action: string }> }) {
  try { const { action } = await params; const body = await req.json().catch(() => ({})); return Response.json(await run(action, body)); }
  catch (e) { return errResponse(e); }
}
