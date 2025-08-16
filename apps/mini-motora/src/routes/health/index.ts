import type { Bindings } from "../../common/bindings";
import { ErrorSchema } from "../../common/schema";
import { Provider } from "../../providers";
import { getHealthCheck } from "../../utils/search";
import { createRoute } from "@hono/zod-openapi";
import { OpenAPIHono } from "@hono/zod-openapi";
import { env } from "hono/adapter";
import type { Context } from "hono";
import type { KVNamespace, Fetcher } from "@cloudflare/workers-types";
import { HealthSchema } from "./schema";

type AppContext = Context<{
  Bindings: Bindings;
  Variables: {
    requestId: string;
  };
}>;

type AppEnv = {
  Bindings: Bindings;
  Variables: {
    requestId: string;
  };
};

const app = new OpenAPIHono<AppEnv>().openapi(
  createRoute({
    method: "get",
    path: "/",
    summary: "Health Check",
    responses: {
      200: {
        content: {
          "application/json": {
            schema: HealthSchema,
          },
        },
        description: "Retrieve health status and environment configuration",
      },
      400: {
        content: {
          "application/json": {
            schema: ErrorSchema,
          },
        },
        description: "Returns an error",
      },
      500: {
        content: {
          "application/json": {
            schema: ErrorSchema,
          },
        },
        description: "Returns an error",
      },
    },
  }),
  async (c: AppContext) => {
    c.set("requestId", crypto.randomUUID());
    console.log("Health check endpoint called");
    const envs = env(c);
    console.log("Environment loaded", {
      hasPluggy: !!envs.PLUGGY_CLIENT_ID,
      hasTypesense: !!envs.TYPESENSE_API_KEY,
    });

    try {
      const api = new Provider();

      const providers = await api.getHealthCheck({
        kv: c.env.KV as KVNamespace,
        fetcher: c.env.TELLER_CERT as Fetcher,
        envs,
      });

      const search = await getHealthCheck(envs);

      const allServices = {
        ...providers,
        search,
        environment: {
          pluggy: !!envs.PLUGGY_CLIENT_ID,
          typesense: !!envs.TYPESENSE_API_KEY,
        },
      };

      const { environment, ...services } = allServices;
      const isHealthy = Object.values(services).every(
        (service): service is { healthy: boolean } =>
          typeof service === "object" &&
          service !== null &&
          "healthy" in service &&
          typeof (service as any).healthy === "boolean"
      );

      console.log("Final health status:", isHealthy);

      if (isHealthy) {
        return c.json(
          {
            data: allServices,
          },
          200
        );
      }

      return c.json(
        {
          code: "bad_request",
          message: "Service unhealthy",
          requestId: c.get("requestId"),
        },
        400
      );
    } catch (error) {
      console.error("Health check error:", error);
      return c.json(
        {
          code: "internal_server_error",
          message: error instanceof Error ? error.message : "Unknown error",
          requestId: c.get("requestId"),
        },
        500
      );
    }
  }
);

export default app;
