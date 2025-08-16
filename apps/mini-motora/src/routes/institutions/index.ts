import type { Bindings } from '../../common/bindings';
import { ErrorSchema } from '../../common/schema';
import type { Providers } from '../../providers/types';
import { createErrorResponse } from '../../utils/error';
import { SearchClient } from '../../utils/search';
import { createRoute } from '@hono/zod-openapi';
import { OpenAPIHono } from '@hono/zod-openapi';
import { env } from 'hono/adapter';
import {
  InstitutionParamsSchema,
  InstitutionsSchema,
  UpdateUsageParamsSchema,
  UpdateUsageSchema,
} from './schema';
import { PlaidProvider } from '../../providers/plaid/plaid-provider';
import { PlaidApi } from '../../providers/plaid/plaid-api';
import { TellerProvider } from '../../providers/teller/teller-provider';
import { PluggyProvider } from '../../providers/pluggy/pluggy-provider';
import { transformInstitution as transformTellerInstitution } from '../../providers/teller/transform';

type Document = {
  id: string;
  name: string;
  logo: string | null;
  available_history: number | null;
  provider: Providers;
  popularity: number;
  countries?: string[];
};

type SearchResult = {
  hits: {
    document: Document;
  }[];
};

const app = new OpenAPIHono<{ Bindings: Bindings }>()
  .openapi(
    createRoute({
      method: 'get',
      path: '/',
      summary: 'Get Institutions',
      request: {
        query: InstitutionParamsSchema,
      },
      responses: {
        200: {
          content: {
            'application/json': {
              schema: InstitutionsSchema,
            },
          },
          description: 'Retrieve institutions',
        },
        400: {
          content: {
            'application/json': {
              schema: ErrorSchema,
            },
          },
          description: 'Returns an error',
        },
      },
    }),
    async (c: any) => {
      const envs = env(c);
      const { countryCode, q = '*', limit = '50' } = c.req.valid('query');

      try {
        // Try to get institutions from Typesense first
        if (envs.TYPESENSE_API_KEY && envs.TYPESENSE_ENDPOINT) {
          try {
            const typesense = SearchClient(envs);

            // First check if collection exists, create if it doesn't
            let collectionExists = true;
            try {
              await typesense.collections('institutions').retrieve();
            } catch (collectionError) {
              collectionExists = false;
              // Collection doesn't exist, create it
              try {
                await typesense.collections().create({
                  name: 'institutions',
                  fields: [
                    { name: 'name', type: 'string' },
                    { name: 'id', type: 'string' },
                    { name: 'logo', type: 'string', optional: true },
                    { name: 'available_history', type: 'int32', optional: true },
                    { name: 'provider', type: 'string' },
                    { name: 'popularity', type: 'int32' },
                    { name: 'countries', type: 'string[]', optional: true },
                  ],
                  default_sorting_field: 'popularity',
                });
                collectionExists = true;
              } catch (createError) {
                console.error('Error creating collection:', createError);
              }
            }

            if (collectionExists) {
              const searchParameters = {
                q: q === '*' ? '' : q,
                query_by: 'name',
                filter_by: countryCode ? `countries:=${countryCode}` : '',
                per_page: parseInt(limit),
                cache: true,
              };

              try {
                const searchResults = await typesense
                  .collections('institutions')
                  .documents()
                  .search(searchParameters);

                if (searchResults?.hits && searchResults.hits.length > 0) {
                  return c.json(
                    {
                      data: searchResults.hits.map((hit: any) => hit.document),
                    },
                    200
                  );
                }
              } catch (searchError) {
                console.error('Error searching in Typesense:', searchError);
                // Don't throw, continue with provider fetching
              }
            }
          } catch (clientError) {
            console.error('Error initializing Typesense client:', clientError);
          }
        }

        // Fetch institutions from providers in parallel
        const [plaidInstitutions, tellerInstitutions, pluggyInstitutions] =
          await Promise.allSettled([
            // Get Plaid institutions
            (async () => {
              try {
                const plaidApi = new PlaidApi({
                  envs,
                  kv: c.env.KV,
                });
                const institutions = await plaidApi.getInstitutionsDirect(
                  countryCode ? [countryCode as any] : []
                );
                return (
                  institutions?.map(institution => ({
                    id: institution.institution_id,
                    name: institution.name,
                    logo: institution.logo || null,
                    popularity: 0,
                    available_history: null,
                    provider: 'plaid' as const,
                    countries: institution.country_codes || [],
                  })) || []
                );
              } catch (error) {
                console.error('Error fetching Plaid institutions:', error);
                return [];
              }
            })(),
            // Get Teller institutions
            (async () => {
              try {
                if (!countryCode || ['US', 'CA'].includes(countryCode)) {
                  const tellerProvider = new TellerProvider({
                    envs,
                    kv: c.env.KV,
                  });
                  const institutions = await tellerProvider.getInstitutions();
                  return (
                    institutions?.map(institution => ({
                      id: institution.id,
                      name: institution.name,
                      logo: null,
                      popularity: 0,
                      available_history: null,
                      provider: 'teller' as const,
                      countries: ['US', 'CA'],
                    })) || []
                  );
                }
                return [];
              } catch (error) {
                console.error('Error fetching Teller institutions:', error);
                return [];
              }
            })(),
            // Get Pluggy institutions
            (async () => {
              try {
                if (!countryCode || countryCode === 'BR') {
                  const pluggyProvider = new PluggyProvider({
                    envs,
                    kv: c.env.KV,
                  });
                  const institutions = await pluggyProvider.getInstitutions({ countryCode: 'BR' });
                  return (
                    institutions?.map(institution => ({
                      id: institution.id,
                      name: institution.name,
                      logo: institution.logo || null,
                      popularity: 0,
                      available_history: null,
                      provider: 'pluggy' as const,
                      countries: ['BR'],
                    })) || []
                  );
                }
                return [];
              } catch (error) {
                console.error('Error fetching Pluggy institutions:', error);
                return [];
              }
            })(),
          ]);

        // Combine results from all providers
        const allInstitutions = [
          ...(plaidInstitutions.status === 'fulfilled' ? plaidInstitutions.value : []),
          ...(tellerInstitutions.status === 'fulfilled' ? tellerInstitutions.value : []),
          ...(pluggyInstitutions.status === 'fulfilled' ? pluggyInstitutions.value : []),
        ];

        // Filter and process results
        const uniqueInstitutions = allInstitutions.filter(
          (institution, index, self) =>
            index ===
            self.findIndex(t => t.name === institution.name && t.provider === institution.provider)
        );

        const searchFiltered =
          q !== '*'
            ? uniqueInstitutions.filter(inst => inst.name.toLowerCase().includes(q.toLowerCase()))
            : uniqueInstitutions;

        const paginatedResults = searchFiltered.slice(0, parseInt(limit));

        // Update Typesense in the background
        if (envs.TYPESENSE_API_KEY && envs.TYPESENSE_ENDPOINT) {
          (async () => {
            try {
              const typesense = SearchClient(envs);
              const chunkSize = 50;

              // Ensure collection exists
              try {
                await typesense.collections('institutions').retrieve();
              } catch (error) {
                await typesense.collections().create({
                  name: 'institutions',
                  fields: [
                    { name: 'name', type: 'string' },
                    { name: 'id', type: 'string' },
                    { name: 'logo', type: 'string', optional: true },
                    { name: 'available_history', type: 'int32', optional: true },
                    { name: 'provider', type: 'string' },
                    { name: 'popularity', type: 'int32' },
                    { name: 'countries', type: 'string[]', optional: true },
                  ],
                  default_sorting_field: 'popularity',
                });
              }

              // Import in chunks
              for (let i = 0; i < paginatedResults.length; i += chunkSize) {
                const chunk = paginatedResults.slice(i, i + chunkSize);
                try {
                  await typesense
                    .collections('institutions')
                    .documents()
                    .import(
                      chunk.map(doc => ({
                        ...doc,
                        id: doc.id.toString(), // Ensure ID is a string
                        available_history: doc.available_history || 0,
                        popularity: doc.popularity || 0,
                      })),
                      { action: 'upsert' }
                    );

                  // Add small delay between chunks
                  await new Promise(resolve => setTimeout(resolve, 100));
                } catch (importError) {
                  console.error(`Error importing chunk ${i}-${i + chunkSize}:`, importError);
                }
              }
            } catch (error) {
              console.error('Error updating Typesense:', error);
            }
          })();
        }

        return c.json({ data: paginatedResults }, 200);
      } catch (error) {
        console.error('Error in institutions endpoint:', error);
        return c.json(createErrorResponse(error, c.get('requestId')), 400);
      }
    }
  )
  .openapi(
    createRoute({
      method: 'put',
      path: '/{id}/usage',
      summary: 'Update Institution Usage',
      request: {
        params: UpdateUsageParamsSchema,
      },
      responses: {
        200: {
          content: {
            'application/json': {
              schema: UpdateUsageSchema,
            },
          },
          description: 'Update institution usage',
        },
        400: {
          content: {
            'application/json': {
              schema: ErrorSchema,
            },
          },
          description: 'Returns an error',
        },
      },
    }),
    async (c: any) => {
      const envs = env(c);
      const id = c.req.param('id');

      try {
        // Check if Typesense is configured
        if (!envs.TYPESENSE_API_KEY || !envs.TYPESENSE_ENDPOINT) {
          return c.json(
            {
              data: {
                id,
                popularity: 0,
              },
            },
            200
          );
        }

        const typesense = SearchClient(envs);

        // Get current document
        const currentDoc = await typesense.collections('institutions').documents(id).retrieve();

        // Parse document and increment popularity
        const parsedDoc = typeof currentDoc === 'string' ? JSON.parse(currentDoc) : currentDoc;
        const updatedPopularity = (parsedDoc?.popularity || 0) + 1;

        // Update document with new popularity
        const updatedDoc = await typesense.collections('institutions').documents(id).update({
          popularity: updatedPopularity,
        });

        const result = typeof updatedDoc === 'string' ? JSON.parse(updatedDoc) : updatedDoc;

        return c.json(
          {
            data: result,
          },
          200
        );
      } catch (error) {
        console.error('Error updating institution usage:', error);
        return c.json(createErrorResponse(error, c.get('requestId')), 400);
      }
    }
  )
  .openapi(
    createRoute({
      method: 'get',
      path: '/plaid-test',
      summary: 'Test Plaid Integration',
      request: {
        query: InstitutionParamsSchema,
      },
      responses: {
        200: {
          content: {
            'application/json': {
              schema: InstitutionsSchema,
            },
          },
          description: 'Test Plaid integration',
        },
        400: {
          content: {
            'application/json': {
              schema: ErrorSchema,
            },
          },
          description: 'Returns an error',
        },
      },
    }),
    async c => {
      const envs = env(c);
      const { countryCode } = c.req.valid('query');

      console.log('Plaid test endpoint called with countryCode:', countryCode);
      console.log('Plaid environment variables:', {
        PLAID_CLIENT_ID: envs.PLAID_CLIENT_ID ? 'Exists' : 'Missing',
        PLAID_SECRET: envs.PLAID_SECRET ? 'Exists' : 'Missing',
        PLAID_ENVIRONMENT: envs.PLAID_ENVIRONMENT || 'Not set',
      });

      try {
        const plaid = new PlaidProvider({
          envs,
          kv: c.env.KV,
        });

        const institutions = await plaid.getInstitutions({ countryCode });

        return c.json(
          {
            data: institutions.map(institution => ({
              id: institution.id,
              name: institution.name,
              logo: institution.logo ?? null,
              provider: institution.provider,
            })),
          },
          200
        );
      } catch (error) {
        console.error('Error in Plaid test endpoint:', error);
        const errorResponse = createErrorResponse(error, c.get('requestId'));

        return c.json(errorResponse, 400);
      }
    }
  )
  .openapi(
    createRoute({
      method: 'get',
      path: '/plaid-direct',
      summary: 'Test Plaid Direct Integration',
      request: {
        query: InstitutionParamsSchema,
      },
      responses: {
        200: {
          content: {
            'application/json': {
              schema: InstitutionsSchema,
            },
          },
          description: 'Test Plaid direct integration',
        },
        400: {
          content: {
            'application/json': {
              schema: ErrorSchema,
            },
          },
          description: 'Returns an error',
        },
      },
    }),
    async c => {
      const envs = env(c);
      const { countryCode } = c.req.valid('query');

      console.log('Plaid direct test endpoint called with countryCode:', countryCode);
      console.log('Plaid environment variables:', {
        PLAID_CLIENT_ID: envs.PLAID_CLIENT_ID ? 'Exists' : 'Missing',
        PLAID_SECRET: envs.PLAID_SECRET ? 'Exists' : 'Missing',
        PLAID_ENVIRONMENT: envs.PLAID_ENVIRONMENT || 'Not set',
      });

      try {
        const plaidApi = new PlaidApi({
          envs,
          kv: c.env.KV,
        });

        console.log('Calling plaidApi.getInstitutionsDirect...');
        const institutions = await plaidApi.getInstitutionsDirect([countryCode as any]);
        console.log(`Received ${institutions.length} institutions from Plaid direct`);

        const transformedInstitutions = institutions.map(institution => ({
          id: institution.institution_id,
          name: institution.name,
          logo: institution.logo || null,
          provider: 'plaid' as const,
        }));

        return c.json(
          {
            data: transformedInstitutions,
          },
          200
        );
      } catch (error) {
        console.error('Error in Plaid direct test endpoint:', error);
        const errorResponse = createErrorResponse(error, c.get('requestId'));

        return c.json(errorResponse, 400);
      }
    }
  )
  .openapi(
    createRoute({
      method: 'get',
      path: '/plaid-countries',
      summary: 'Test Plaid with Specific Countries',
      responses: {
        200: {
          content: {
            'application/json': {
              schema: InstitutionsSchema,
            },
          },
          description: 'Test Plaid with specific countries',
        },
        400: {
          content: {
            'application/json': {
              schema: ErrorSchema,
            },
          },
          description: 'Returns an error',
        },
      },
    }),
    async c => {
      const envs = env(c);

      console.log('Plaid countries test endpoint called');
      console.log('Plaid environment variables:', {
        PLAID_CLIENT_ID: envs.PLAID_CLIENT_ID ? 'Exists' : 'Missing',
        PLAID_SECRET: envs.PLAID_SECRET ? 'Exists' : 'Missing',
        PLAID_ENVIRONMENT: envs.PLAID_ENVIRONMENT || 'Not set',
      });

      try {
        const plaidApi = new PlaidApi({
          envs,
          kv: c.env.KV,
        });

        const countries = ['US', 'CA', 'GB', 'FR', 'ES', 'IE', 'NL', 'DE', 'BR'];
        console.log('Testing with countries:', countries);

        const institutions = await plaidApi.getInstitutionsDirect(countries as any[]);
        console.log(`Received ${institutions.length} institutions from Plaid countries test`);

        const transformedInstitutions = institutions.map(institution => ({
          id: institution.institution_id,
          name: institution.name,
          logo: institution.logo || null,
          provider: 'plaid' as const,
          countries: institution.country_codes,
        }));

        // Agrupar por país para el análisis
        const byCountry = countries.reduce(
          (acc, country) => {
            acc[country] = transformedInstitutions.filter(inst =>
              inst.countries.includes(country)
            ).length;
            return acc;
          },
          {} as Record<string, number>
        );

        console.log('Institutions by country:', byCountry);

        return c.json(
          {
            data: transformedInstitutions,
            summary: {
              total: transformedInstitutions.length,
              byCountry,
            },
          },
          200
        );
      } catch (error) {
        console.error('Error in Plaid countries test endpoint:', error);
        const errorResponse = createErrorResponse(error, c.get('requestId'));

        return c.json(errorResponse, 400);
      }
    }
  );

export default app;
