import { NextResponse } from "next/server";
import { getStorageMode, loadPortalState, savePortalState } from "@/lib/storage";
import type { PortalState } from "@/types/portal";

export async function GET() {
  const state = await loadPortalState();
  return NextResponse.json({ state, storageMode: getStorageMode() });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { state?: PortalState };
    if (!body.state) {
      return NextResponse.json({ error: "Missing state payload" }, { status: 400 });
    }
    const saved = await savePortalState(body.state);
    return NextResponse.json({ ok: true, state: saved, storageMode: getStorageMode() });
  } catch {
    return NextResponse.json({ error: "Failed to save state" }, { status: 500 });
  }
}
