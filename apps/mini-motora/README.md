# Motora Engine

Motora is a Cloudflare Workers-based API engine that provides unified access to multiple banking data providers including Plaid, Teller, GoCardless, and Pluggy.

## Features

- Multi-provider support for banking data access
- Unified API interface across providers
- Built on Cloudflare Workers for edge computing
- TypeScript support with full type definitions
- Swagger/OpenAPI documentation
- KV storage integration
- Health check monitoring
- CDN integration via Cloudflare R2 storage. Check the logo file utils to set the correct bucket name and CDN URL path.

## Installation

```bash
bun install
```

## Running the Engine

```bash
bun run dev
```

## Local vs Remote Deploy

Local deploy is done using `bun run dev` and will run the engine locally.

Remote deploy is done using `bun run deploy` and will deploy the engine to Cloudflare Workers.

## Deploying the Engine

```bash
bun run deploy
```

See `wrangler.toml` for more details.

Scripts are located in the `tasks` directory. Run them using `bun run tasks/<script-name>.ts`. The following scripts are available:

- `get-institutions.ts`: Get institutions from the Pluggy API and save them to the database.
- `download-logos.ts`: Download logos from the database and save them to the CDN.
- `import-institutions.ts`: Import institutions from the database into the Typesense search index.

Commands to run them:

```bash
bun run tasks/get-institutions.ts
```
