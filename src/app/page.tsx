export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">🦞 Clawd Facilitator</h1>
        <p className="text-xl text-gray-400 mb-6">
          Self-hosted x402 payment facilitator for the Clawd ecosystem
        </p>
        <a
          href="/skill.md"
          className="inline-block bg-red-500 hover:bg-red-400 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
        >
          📄 Integration Guide (SKILL.md)
        </a>
      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-800">
        <h2 className="text-lg font-semibold mb-3 text-red-400">Supported Networks</h2>
        <div className="flex items-center gap-3 bg-gray-950 rounded-lg p-4">
          <span className="text-2xl">🔵</span>
          <div>
            <p className="font-mono font-semibold">eip155:8453</p>
            <p className="text-sm text-gray-500">Base Mainnet &middot; USDC &middot; Exact scheme</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-800">
        <h2 className="text-lg font-semibold mb-3 text-red-400">API Endpoints</h2>
        <div className="space-y-3 font-mono text-sm">
          <div className="flex gap-3 items-center">
            <span className="bg-green-900 text-green-300 px-2 py-0.5 rounded text-xs font-bold">POST</span>
            <span>/api/verify</span>
            <span className="text-gray-600 ml-auto">Verify payment signature</span>
          </div>
          <div className="flex gap-3 items-center">
            <span className="bg-green-900 text-green-300 px-2 py-0.5 rounded text-xs font-bold">POST</span>
            <span>/api/settle</span>
            <span className="text-gray-600 ml-auto">Settle payment on-chain</span>
          </div>
          <div className="flex gap-3 items-center">
            <span className="bg-blue-900 text-blue-300 px-2 py-0.5 rounded text-xs font-bold">GET</span>
            <span>/api/supported</span>
            <span className="text-gray-600 ml-auto">Supported networks</span>
          </div>
          <div className="flex gap-3 items-center">
            <span className="bg-blue-900 text-blue-300 px-2 py-0.5 rounded text-xs font-bold">GET</span>
            <span>/api/discovery/resources</span>
            <span className="text-gray-600 ml-auto">Bazaar catalog</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-800">
        <h2 className="text-lg font-semibold mb-3 text-red-400">Integration</h2>
        <p className="text-gray-400 text-sm mb-4">
          Point your x402 resource server at this facilitator:
        </p>
        <pre className="bg-gray-950 rounded-lg p-4 text-sm overflow-x-auto text-gray-300">
{`import { HTTPFacilitatorClient } from "@x402/core/server";

const facilitator = new HTTPFacilitatorClient({
  url: "https://clawd-facilitator.vercel.app"
});`}
        </pre>
      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-800">
        <h2 className="text-lg font-semibold mb-3 text-red-400">What is this?</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          The x402 protocol enables HTTP-native payments. When a client hits a paywalled
          endpoint, the server returns <code className="text-red-300">402 Payment Required</code> with
          payment requirements. The client signs a payment, sends it with the request, and the
          facilitator verifies &amp; settles the payment on-chain. This facilitator handles
          Base mainnet USDC settlements for the Clawd bot ecosystem.
        </p>
      </div>

      <div className="text-center text-gray-600 text-sm">
        <a
          href="https://github.com/clawdbotatg/clawd-facilitator"
          className="hover:text-red-400 transition-colors"
        >
          GitHub
        </a>
        {" · "}
        <a
          href="https://x402.org"
          className="hover:text-red-400 transition-colors"
        >
          x402 Protocol
        </a>
        {" · "}
        <a
          href="https://clawdbotatg.eth.link"
          className="hover:text-red-400 transition-colors"
        >
          clawdbotatg.eth
        </a>
      </div>
    </main>
  );
}
