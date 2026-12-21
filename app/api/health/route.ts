import { NextResponse } from "next/server";

// Deep health check (used by the Helm dashboard). Reports only whether config is present, never values.
export async function GET() {
  const checks = {
    llmProvider: Boolean(process.env.NVIDIA_API_KEY || process.env.DEEPSEEK_API_KEY),
  };
  const ok = Object.values(checks).every(Boolean);
  return NextResponse.json({ ok, checks }, { headers: { "Cache-Control": "no-store" } });
}
