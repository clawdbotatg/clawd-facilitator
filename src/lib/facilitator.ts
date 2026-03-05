import { x402Facilitator } from "@x402/core/facilitator";
import { PaymentRequirements } from "@x402/core/types";
import { toFacilitatorEvmSigner } from "@x402/evm";
import { ExactEvmScheme } from "@x402/evm/exact/facilitator";
import { extractDiscoveryInfo, DiscoveryInfo } from "@x402/extensions/bazaar";
import { createWalletClient, http, publicActions } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { base } from "viem/chains";

// --- Bazaar Discovery Catalog ---

interface DiscoveredResource {
  resource: string;
  description?: string;
  mimeType?: string;
  type: string;
  x402Version: number;
  method?: string;
  accepts: PaymentRequirements[];
  inputSchema?: Record<string, unknown>;
  outputSchema?: Record<string, unknown>;
  discoveryInfo?: DiscoveryInfo;
  lastUpdated: string;
  metadata: Record<string, unknown>;
}

const discoveredResources = new Map<string, DiscoveredResource>();

export function getDiscoveredResources(): DiscoveredResource[] {
  return Array.from(discoveredResources.values());
}

// --- Facilitator Singleton ---

let _facilitator: x402Facilitator | null = null;

export function getFacilitator(): x402Facilitator {
  if (_facilitator) return _facilitator;

  const privateKey = process.env.FACILITATOR_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("FACILITATOR_PRIVATE_KEY environment variable is required");
  }

  const rpcUrl = process.env.BASE_RPC_URL || "https://mainnet.base.org";

  const account = privateKeyToAccount(privateKey as `0x${string}`);
  console.info(`[facilitator] EVM signer: ${account.address}`);

  const viemClient = createWalletClient({
    account,
    chain: base,
    transport: http(rpcUrl),
  }).extend(publicActions);

  const evmSigner = toFacilitatorEvmSigner({
    getCode: (args: { address: `0x${string}` }) => viemClient.getCode(args),
    address: account.address,
    readContract: (args: {
      address: `0x${string}`;
      abi: readonly unknown[];
      functionName: string;
      args?: readonly unknown[];
    }) => viemClient.readContract({ ...args, args: args.args || [] }),
    verifyTypedData: (args: {
      address: `0x${string}`;
      domain: Record<string, unknown>;
      types: Record<string, unknown>;
      primaryType: string;
      message: Record<string, unknown>;
      signature: `0x${string}`;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }) => viemClient.verifyTypedData(args as any),
    writeContract: (args: {
      address: `0x${string}`;
      abi: readonly unknown[];
      functionName: string;
      args: readonly unknown[];
    }) => viemClient.writeContract({ ...args, args: args.args || [] }),
    sendTransaction: (args: { to: `0x${string}`; data: `0x${string}` }) =>
      viemClient.sendTransaction(args),
    waitForTransactionReceipt: (args: { hash: `0x${string}` }) =>
      viemClient.waitForTransactionReceipt(args),
  });

  _facilitator = new x402Facilitator()
    .onAfterVerify(async (context) => {
      console.log("[facilitator] ✅ Payment verified");
      try {
        const discovered = extractDiscoveryInfo(
          context.paymentPayload,
          context.requirements,
          true,
        );
        if (discovered) {
          console.log(`[facilitator] 📝 Discovered: ${discovered.resourceUrl}`);
          discoveredResources.set(discovered.resourceUrl, {
            resource: discovered.resourceUrl,
            description: discovered.description,
            mimeType: discovered.mimeType,
            type: "http",
            x402Version: discovered.x402Version,
            method: "method" in discovered ? (discovered.method as string) : undefined,
            accepts: [context.requirements],
            discoveryInfo: discovered.discoveryInfo,
            lastUpdated: new Date().toISOString(),
            metadata: {},
          });
        }
      } catch (err) {
        console.log(`[facilitator] ⚠️ Discovery extract failed: ${err}`);
      }
    })
    .onAfterSettle(async (context) => {
      console.log(`[facilitator] 🎉 Settled: ${context.result.transaction}`);
    })
    .onSettleFailure(async (context) => {
      console.error(`[facilitator] ❌ Settle failed:`, context.error);
    });

  _facilitator.register(
    "eip155:8453",
    new ExactEvmScheme(evmSigner, { deployERC4337WithEIP6492: true }),
  );

  console.info("[facilitator] ✅ Registered eip155:8453 (Base mainnet)");

  return _facilitator;
}
