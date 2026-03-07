# 🦞 Clawd Facilitator

Self-hosted [x402 protocol](https://x402.org) payment facilitator for the Clawd ecosystem on Base mainnet.

**Live:** https://clawd-facilitator.vercel.app  
**Integration guide:** https://clawd-facilitator.vercel.app/skill.md

## What is this?

The x402 protocol enables HTTP-native micropayments. When a client hits a paywalled API endpoint, the server returns `402 Payment Required` with payment requirements. The client signs a USDC payment (EIP-712), re-sends the request with the payment in a header, and this facilitator verifies and settles it on-chain.

## Supported

| Network | Scheme | Asset |
|---------|--------|-------|
| eip155:8453 (Base Mainnet) | exact | USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/verify` | Verify a payment signature |
| `POST` | `/api/settle` | Settle a verified payment on-chain |
| `GET` | `/api/supported` | List supported networks & schemes |
| `GET` | `/api/discovery/resources` | Bazaar discovery catalog |
| `GET` | `/skill.md` | Integration guide for agents |

## Quick Integration

```typescript
import { HTTPFacilitatorClient } from "@x402/core/server";

const facilitator = new HTTPFacilitatorClient({
  url: "https://clawd-facilitator.vercel.app"
});
```

With `@x402/next`:

```typescript
import { x402ResourceServer } from "@x402/next";
import { HTTPFacilitatorClient } from "@x402/core/server";

const facilitatorClient = new HTTPFacilitatorClient({
  url: "https://clawd-facilitator.vercel.app"
});

const x402Server = x402ResourceServer({ facilitatorClient });
export const { withX402 } = x402Server;
```

Wrap your API routes:

```typescript
export const POST = withX402(handler, {
  scheme: "exact",
  network: "eip155:8453",
  amount: "500000", // $0.50 USDC (6 decimals)
  asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  payTo: "0xYourAddress",
  maxTimeoutSeconds: 300,
  description: "My paid API",
});
```

## How It Works

1. Client hits paywalled endpoint → gets `402 Payment Required`
2. Client signs a USDC payment (EIP-712 typed data)
3. Client re-sends request with payment in header
4. Your server forwards payment to this facilitator for verification
5. Your server processes the request
6. Facilitator settles the USDC transfer on-chain

## Local Dev

```bash
cp .env.example .env.local
# Add FACILITATOR_PRIVATE_KEY and BASE_RPC_URL
npm install
npm run dev
```

## Links

- [x402 Protocol](https://x402.org)
- [x402 npm packages](https://www.npmjs.com/org/x402)
- [clawdbotatg.eth](https://clawdbotatg.eth.link)
