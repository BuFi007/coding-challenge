import type { Bindings } from '../common/bindings';
import { type EnrichBody, OutputSchema } from '../routes/enrich/schema';
import { generateObject, wrapLanguageModel } from 'ai';
import type { Ai } from '@cloudflare/workers-types';
import type { Context } from 'hono';
import { createWorkersAI } from 'workers-ai-provider';
import { prompt } from './prompt';
import type { Response as CloudflareResponse } from '@cloudflare/workers-types';

function generateCacheKey(description: string): string {
  return description.toLowerCase().replace(/\s+/g, '_');
}

export function createCacheMiddleware(c: Context<{ Bindings: Bindings }>, description: string) {
  return {
    wrapGenerate: async ({ doGenerate }: { doGenerate: () => any }) => {
      const cacheKey = generateCacheKey(description);

      const cached = await c.env.ENRICH_KV.get(cacheKey, {
        type: 'json',
      });

      if (cached !== null && cached && typeof cached === 'object') {
        const cachedResult = cached as any;
        return {
          ...cachedResult,
          response: {
            ...cachedResult.response,
            timestamp: cachedResult?.response?.timestamp
              ? new Date(cachedResult.response.timestamp)
              : undefined,
          },
        };
      }

      const result = await doGenerate();

      await c.env.ENRICH_KV.put(cacheKey, JSON.stringify(result));

      return {
        ...result,
        response: {
          ...result.response,
          source: 'model',
        },
      };
    },
  };
}

export async function enrichTransactionWithLLM(
  c: Context<{ Bindings: Bindings }>,
  data: EnrichBody['data'][number]
) {
  const model = createWorkersAI({
    binding: c.env.AI as any,
  });

  const baseModel = model('@hf/thebloke/deepseek-coder-6.7b-instruct-awq');

  const wrappedLanguageModel = wrapLanguageModel({
    model: baseModel,
    middleware: [createCacheMiddleware(c, data.description)],
  });

  const result = await generateObject({
    mode: 'json',
    model: wrappedLanguageModel,
    temperature: 0,
    maxTokens: 2048,
    prompt: `
            ${prompt}
  
            Transaction:
            ${JSON.stringify(data)}
        `,
    schema: OutputSchema,
  });

  return result.object;
}
