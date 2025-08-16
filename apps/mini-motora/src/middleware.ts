import type { Context, Next } from "hono";
import { env } from "hono/adapter";
import { bearerAuth } from "hono/bearer-auth";
import { cache } from "hono/cache";
import { logger as honoLogger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { logger } from "./utils/logger";

const PUBLIC_PATHS = ["/", "/api-docs", "/swagger", "/health"];

const authMiddleware = async (c: Context, next: Next) => {
  const path = c.req.path;
  
  if (PUBLIC_PATHS.includes(path)) {
    logger(`Accessing public path: ${path}`);
    return next();
  }

  const { API_SECRET_KEY } = env(c);
  logger(`Authenticating request to: ${path}`);

  try {
    const bearer = bearerAuth({ token: API_SECRET_KEY });
    return await bearer(c, next);
  } catch (error) {
    logger(`Authentication failed for path: ${path}`);
    throw error;
  }
};

const cacheMiddleware = async (c: Context, next: Next) => {
  if (process.env.NODE_ENV === "development") {
    logger('Cache disabled in development mode');
    return next();
  }

  logger(`Applying cache for: ${c.req.path}`);
  return cache({
    cacheName: "engine",
    cacheControl: "max-age=3600",
  })(c, next);
};

const securityMiddleware = secureHeaders();
const loggingMiddleware = honoLogger();

export {
  authMiddleware,
  cacheMiddleware,
  securityMiddleware,
  loggingMiddleware,
};