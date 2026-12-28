# Personal Blog

This repository contains my personal blog website written in Svelte as well as all content.

## Development

Install dependencies with `npm install` (or `pnpm install` or `yarn`), then start a development server:

```bash
npm run dev
```

## Deployment

Deploy as a Cloudflare Worker named `blog` with the repository root as the working directory. Set the build command to `npm run build` and the deploy command to `npx cf deploy --prebuilt`. Workers does not need a Pages output directory.

The SvelteKit Cloudflare adapter reads `cloudflare.config.ts` and generates the SSR Worker and assets under `.cloudflare/output`. After building, run `npx cf deploy --prebuilt --dry-run` to check the bundle locally.
