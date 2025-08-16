import type { Bindings } from "../../common/bindings";
import { ErrorSchema } from "../../common/schema";
import { createErrorResponse } from "../../utils/error";
import { OpenAPIHono, createRoute } from "@hono/zod-openapi";
import { z } from "zod";
// import type { Context } from "hono";
import { PluggyApi } from "../../providers/pluggy/pluggy-api";

const PixTransferBodySchema = z
  .object({
    fromAccountId: z.string().openapi({ description: "Source account id" }),
    toAccountId: z
      .string()
      .openapi({ description: "Destination account id or PIX key" }),
    amount: z
      .number()
      .positive()
      .openapi({ description: "Amount to transfer" }),
  })
  .openapi("PixTransferBodySchema");

const PixTransferResponseSchema = z
  .object({
    id: z.string().describe("Transfer id"),
    status: z
      .enum(["created", "processing", "succeeded", "failed"])
      .describe("Transfer status"),
  })
  .openapi("PixTransferResponseSchema");

// @ts-ignore generic typing loosened for local typecheck
const app = new OpenAPIHono().openapi(
  // @ts-ignore openapi route typing in local dev
  createRoute({
    method: "post",
    path: "/transfer",
    summary: "Create a PIX transfer (Pluggy)",
    request: {
      body: {
        content: {
          "application/json": {
            // @ts-ignore openapi schema typing
            schema: PixTransferBodySchema,
          },
        },
      },
    },
    responses: {
      200: {
        content: {
          "application/json": {
            // @ts-ignore openapi schema typing
            schema: PixTransferResponseSchema,
          },
        },
        description: "Transfer created",
      },
      400: {
        content: {
          "application/json": {
            schema: ErrorSchema,
          },
        },
        description: "Returns an error",
      },
    },
  }),
  // @ts-ignore Context typing in local dev
  async (c) => {
    const envs = c.env as unknown as {
      PLUGGY_CLIENT_ID: string;
      PLUGGY_SECRET: string;
      BACKEND_URL: string;
    };
    const { fromAccountId, toAccountId, amount } = await c.req.json();

    const api = new PluggyApi({ kv: c.env.KV, envs });

    try {
      const result = await api.createPixTransfer({
        fromAccountId,
        toAccountId,
        amount,
      });
      return c.json(result, 200);
    } catch (error) {
      const errorResponse = createErrorResponse(error, c.get("requestId"));
      return c.json(errorResponse, 400);
    }
  }
);

export default app;
