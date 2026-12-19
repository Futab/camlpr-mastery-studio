import { NextResponse } from "next/server";
import { verifyPin } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { pin?: string };
    const role = verifyPin(body.pin || "");
    if (!role) {
      return NextResponse.json({ ok: false, error: "Invalid PIN" }, { status: 401 });
    }
    return NextResponse.json({ ok: true, role });
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}
