import { NextResponse } from "next/server";
import { z } from "zod";
import { createServer } from "@bu-challenge/supabase/server";

const Body = z.object({
  data: z.array(
    z.object({
      id: z.string(),
      date: z.string(),
      description: z.string().nullable(),
      currencyCode: z.string(),
      amount: z.number(),
      category: z.string().nullable().optional(),
      status: z.enum(["POSTED", "PENDING"]),
    })
  ),
});

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = Body.safeParse(json);
  if (!parsed.success)
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

  const supabase = await createServer();
  // Save raw payload for testing RLS + storage
  await supabase.from("mini_enrich_requests").insert({ payload: parsed.data });
  return NextResponse.json({ ok: true });
}
