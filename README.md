# CodeBreakers GCEK Website

The official web platform for **CodeBreakers**, the premier coding club of Government College of Engineering Kalahandi (GCEK). Built with Next.js 16 App Router and configured to deploy natively on **Cloudflare Workers** via `vinext` + `@cloudflare/vite-plugin` + `wrangler`.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) + [vinext](https://github.com/cloudflare/vinext)
- **Deployment Target:** [Cloudflare Workers](https://workers.cloudflare.com/) (Static Assets + Cloudflare Images + OpenGraph edge route)
- **Language:** TypeScript
- **Styling:** SCSS Modules + CSS custom properties (dark & light themes)
- **State Management:** Zustand

## Prerequisites

- **Node.js:** v22+ (v24 recommended)
- **Package Manager:** [pnpm](https://pnpm.io/)

## Local Development

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Start the Cloudflare Workers / Vite dev server:
   ```bash
   pnpm dev:vinext
   ```
   *(Or use `pnpm dev` for standard `next dev`.)*

## Building & Deploying to Cloudflare Workers

- **Build Worker & Static Assets:**
  ```bash
  pnpm build:vinext
  ```
- **Preview locally in `workerd`:**
  ```bash
  pnpm start:vinext
  ```
- **Deploy to Cloudflare Workers:**
  ```bash
  pnpm deploy:vinext
  ```
- **Regenerate Worker binding types after editing `wrangler.jsonc`:**
  ```bash
  pnpm exec wrangler types
  ```

## Quality Checks

```bash
pnpm lint
pnpm typecheck
pnpm build:vinext
pnpm exec wrangler deploy --dry-run --config dist/server/wrangler.json
```
