import { NextResponse } from "next/server";

/** Healthcheck conteneur — public, sans dépendance API. */
export async function GET() {
  return NextResponse.json({ ok: true }, { status: 200 });
}
