import { NextResponse } from "next/server";
import { client } from "@bu-challenge/mini-motora/client";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const accountId = searchParams.get("accountId") ?? "";
  const accountType =
    (searchParams.get("accountType") as "credit" | "depository") ??
    "depository";
  const latest = searchParams.get("latest") === "true";

  try {
    const res = await client.transactions.$get({
      query: {
        provider: "pluggy",
        accountId,
        accountType,
        latest: String(latest),
      },
    });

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
