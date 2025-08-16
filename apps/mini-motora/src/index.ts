import { OpenAPIHono } from "@hono/zod-openapi";
import { swaggerUI } from "@hono/swagger-ui";
import { requestId } from "hono/request-id";
import {
  authMiddleware,
  cacheMiddleware,
  securityMiddleware,
  loggingMiddleware,
} from "./middleware";
import { cors } from "hono/cors";
import healthRoutes from "./routes/health/index";
import type { Bindings } from "./common/bindings";
import { apiConfig } from "./utils/docs/config";
import { securityConfig } from "./utils/security";
import transactionsRoutes from "./routes/transactions/index";
import accountRoutes from "./routes/accounts/index";
import institutionRoutes from "./routes/institutions/index";
import ratesRoutes from "./routes/rates/index";
import authRoutes from "./routes/auth/index";
import connectionRoutes from "./routes/connections/index";
import enrichRoutes from "./routes/enrich/index";
import pixRoutes from "./routes/pix/index";

const app = new OpenAPIHono<{ Bindings: Bindings }>({
  defaultHook: (result, c) => {
    if (!result.success) {
      return c.json({ success: false, errors: result.error.errors }, 422);
    }
  },
});

app.use(
  "*",
  cors({
    origin: [
      "http://localhost:3000",
      "https://desk.bu.finance",
      "https://staging-bu-finance.vercel.app",
    ],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Apply global middleware
app.use("*", requestId());
app.use("*", loggingMiddleware);
app.use("*", securityMiddleware);
app.use("*", cacheMiddleware);
app.use("*", authMiddleware);

app.doc("/api-docs", apiConfig);

app.openAPIRegistry.registerComponent(
  "securitySchemes",
  "Bearer",
  securityConfig
);

app.get("/", swaggerUI({ url: "/api-docs" }));
app.get("/swagger", swaggerUI({ url: "/api-docs" }));

// Configure Routes
const appRoutes = app
  .route("/health", healthRoutes)
  .route("/transactions", transactionsRoutes)
  .route("/accounts", accountRoutes)
  .route("/institutions", institutionRoutes)
  .route("/rates", ratesRoutes)
  .route("/auth", authRoutes)
  .route("/connections", connectionRoutes)
  .route("/enrich", enrichRoutes)
  .route("/pix", pixRoutes);

export type AppType = typeof appRoutes;

export default app;
