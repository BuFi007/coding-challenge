import type { Bindings } from "../../common/bindings";
import { ErrorSchema } from "../../common/schema";
import { Provider } from "../../providers";
import { createErrorResponse } from "../../utils/error";
import { createRoute } from "@hono/zod-openapi";
import { OpenAPIHono } from "@hono/zod-openapi";
import { env } from "hono/adapter";
import { TransactionsParamsSchema, TransactionsSchema } from "./schema";

const app = new OpenAPIHono<{ Bindings: Bindings }>().openapi(
  createRoute({
    method: "get",
    path: "/",
    summary: "Get transactions",
    request: {
      query: TransactionsParamsSchema,
    },
    responses: {
      200: {
        content: {
          "application/json": {
            schema: TransactionsSchema,
          },
        },
        description: "Retrieve transactions",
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
  async (c) => {
    const envs = env(c);
    console.log("envs", envs);
    console.log("enter here in transactions index route");
    const { provider, accountId, accountType, latest, accessToken } =
      c.req.valid("query");
    console.log(
      "transactions index route",
      provider,
      accountId,
      accountType,
      latest,
      accessToken
    );

    const api = new Provider({
      provider,
      fetcher: c.env.TELLER_CERT,
      kv: c.env.KV,
      envs,
    });

    try {
      const data = await api.getTransactions({
        accountId,
        accountType,
        latest,
      });

      console.log("data", data);

      return c.json(
        {
          data,
        },
        200
      );
    } catch (error) {
      const errorResponse = createErrorResponse(error, c.get("requestId"));
      console.log("errorResponse", errorResponse);
      return c.json(errorResponse, 400);
    }
  }
);

export default app;
