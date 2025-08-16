import type { Bindings } from '../common/bindings';
import Typesense from 'typesense';

// Circuit breaker state
let isCircuitOpen = false;
let lastFailureTime = 0;
const CIRCUIT_RESET_TIMEOUT = 60000; // 1 minute

export function SearchClient(envs: Bindings) {
  // Check if circuit breaker should be reset
  if (isCircuitOpen && Date.now() - lastFailureTime > CIRCUIT_RESET_TIMEOUT) {
    isCircuitOpen = false;
  }

  // If circuit is open, throw immediately
  if (isCircuitOpen) {
    throw new Error('Typesense circuit breaker is open');
  }

  const client = new Typesense.Client({
    nearestNode: {
      host: envs.TYPESENSE_ENDPOINT!,
      port: 443,
      protocol: 'https',
    },
    nodes: [
      {
        host: envs.TYPESENSE_ENDPOINT_US!,
        port: 443,
        protocol: 'https',
      },
      {
        host: envs.TYPESENSE_ENDPOINT_EU!,
        port: 443,
        protocol: 'https',
      },
      {
        host: envs.TYPESENSE_ENDPOINT_AU!,
        port: 443,
        protocol: 'https',
      },
    ],
    apiKey: envs.TYPESENSE_API_KEY,
    connectionTimeoutSeconds: 15,
    retryIntervalSeconds: 1,
    numRetries: 3,
    healthcheckIntervalSeconds: 5,
    cacheSearchResultsForSeconds: 3600,
  });

  // Wrap the client to implement circuit breaker
  return new Proxy(client, {
    get(target: any, prop: string | symbol) {
      const original = target[prop];
      if (typeof original === 'function') {
        return async function (this: any, ...args: unknown[]) {
          try {
            const result = await original.apply(this, args);
            return result;
          } catch (error) {
            console.error('Typesense operation failed:', error);
            isCircuitOpen = true;
            lastFailureTime = Date.now();
            throw error;
          }
        };
      }
      return original;
    },
  });
}

// Cache for health check results
let lastHealthCheck: { time: number; result: boolean } | null = null;
const HEALTH_CHECK_CACHE_TTL = 60000; // 1 minute

export async function getHealthCheck(envs: Bindings) {
  if (lastHealthCheck && Date.now() - lastHealthCheck.time < HEALTH_CHECK_CACHE_TTL) {
    return { healthy: lastHealthCheck.result };
  }

  try {
    const typesense = SearchClient(envs);
    const searchResponse = await typesense.health.retrieve();
    const result = typeof searchResponse === 'string' && JSON.parse(searchResponse).ok;

    lastHealthCheck = { time: Date.now(), result };
    return { healthy: result };
  } catch (error) {
    console.error('Health check failed:', error);
    lastHealthCheck = { time: Date.now(), result: false };
    return { healthy: false };
  }
}
