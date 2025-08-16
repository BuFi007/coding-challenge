import { hc } from "hono/client";
import type { AppType } from "..";

export const client = hc<AppType>(
  `${process.env.NEXT_PUBLIC_ENGINE_API_URL ?? "http://localhost:3002"}/`,
  {
    headers: {
      Authorization: `Bearer ${process.env.API_SECRET_KEY}`,
    },
  }
);
