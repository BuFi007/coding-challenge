import { NextResponse } from "next/server";
import { client } from "@bu-challenge/mini-motora/client";

export async function POST() {
  try {
    const res = await client.auth.pluggy.link.$post({
      json: { userId: "demo-user", environment: "sandbox" },
    });
    const body = await res.json();
    return NextResponse.json(body);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
