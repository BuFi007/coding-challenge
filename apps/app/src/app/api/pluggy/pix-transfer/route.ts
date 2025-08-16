import { NextResponse } from "next/server";
import { client } from "@bu-challenge/mini-motora/client";

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  if (!json)
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  try {
    const res = await client.pix.transfer.$post({ json });
    if (!res.ok) {
      const body = await res.json();
      return NextResponse.json(body, { status: res.status });
    }
    const body = await res.json();
    return NextResponse.json(body);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
