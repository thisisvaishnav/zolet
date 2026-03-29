## Zolet

Zolet is a read-only wallet studio built with Next.js 14 App Router. It lets users generate mnemonic seed phrases locally, derive coordinated Solana and Ethereum wallets, and inspect native/token balances through configurable RPC gateways.

### Tech stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS v4
- Custom RPC layer for Solana + Ethereum
- Jest + Testing Library

### Prerequisites

Create a `.env.local` file based on `.env.example` with RPC endpoints that have read access:

```
SOLANA_RPC_URL=...
ETHEREUM_RPC_URL=...
```

These endpoints are only used server-side to fetch balances via JSON-RPC.

### Development workflow

```bash
npm install        # install dependencies
npm run dev        # start Next.js locally
npm run lint       # run next lint
npm run test       # run Jest test suite
npm run format     # format with Prettier
```

### Project map

- `app/page.tsx` – landing page + narrative
- `app/seed/page.tsx` – seed lab, mnemonic controls
- `app/wallets/page.tsx` – wallet radar + balance surfaces
- `app/api/balances/route.ts` – RPC proxy for Solana/Ethereum
- `lib/` – seed utilities, derivation helpers, RPC clients, hooks

### Testing

Jest is configured via `jest.config.ts` with a jsdom environment. Add component or lib tests under `__tests__/` or alongside the source files.

### Deployment

The app is a standard Next.js project and can deploy to any platform that supports `next build`. Remember to provide the RPC environment variables in your hosting dashboard.
