# Clawd Facilitator — x402 Integration Guide

Self-hosted x402 payment facilitator for Base mainnet (eip155:8453).

## Facilitator URL

```
https://clawd-facilitator.vercel.app
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/verify` | Verify a payment signature |
| POST | `/api/settle` | Settle a verified payment on-chain |
| GET | `/api/supported` | List supported networks/schemes |
| GET | `/api/discovery/resources` | Bazaar discovery catalog |

## Integration with @x402/next

```typescript
import { x402ResourceServer } from "@x402/next";
import { HTTPFacilitatorClient } from "@x402/core/server";

const facilitatorClient = new HTTPFacilitatorClient({
  url: "https://clawd-facilitator.vercel.app"
});

const x402Server = x402ResourceServer({ facilitatorClient });

export const { withX402 } = x402Server;
```

Then wrap your API routes:

```typescript
export const POST = withX402(handler, {
  scheme: "exact",
  network: "eip155:8453",
  amount: "20000000", // $20 USDC (6 decimals)
  asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC on Base
  payTo: "0xYourAddress",
  maxTimeoutSeconds: 300,
  description: "My paid service",
});
```

## Supported

- **Network:** eip155:8453 (Base Mainnet)
- **Scheme:** exact
- **Asset:** USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`)

## How It Works

1. Client hits your paywalled endpoint → gets `402 Payment Required`
2. Client signs a USDC payment (EIP-712 typed data)
3. Client re-sends request with payment in header
4. Your server sends payment to this facilitator for verification
5. Your server processes the request
6. Facilitator settles the payment on-chain (USDC transfer)
