import { ETHEREUM_TOKENS } from "@/lib/rpc/constants";

const ETHEREUM_RPC_URL = process.env.ETHEREUM_RPC_URL;

if (!ETHEREUM_RPC_URL) {
  console.warn("ETHEREUM_RPC_URL is not configured.");
}

type RpcPayload = {
  jsonrpc: "2.0";
  id: string;
  method: string;
  params?: unknown[];
};

async function ethRpc<T>(payload: RpcPayload) {
  if (!ETHEREUM_RPC_URL) return null;

  const res = await fetch(ETHEREUM_RPC_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`Ethereum RPC error: ${res.status}`);
  const data = (await res.json()) as { result?: T };
  return data.result ?? null;
}

export async function getEthBalance(address: string) {
  const result = await ethRpc<string>({
    jsonrpc: "2.0",
    id: `eth-balance-${address}`,
    method: "eth_getBalance",
    params: [address, "latest"],
  });
  if (!result) return null;
  const wei = BigInt(result);
  return Number(wei) / 1_000_000_000_000_000_000;
}

function padAddress(address: string) {
  return address.toLowerCase().replace(/^0x/, "").padStart(64, "0");
}

export async function getErc20Balances(address: string) {
  const entries = await Promise.all(
    ETHEREUM_TOKENS.map(async (token) => {
      const data = `0x70a08231${padAddress(address)}`;
      const result = await ethRpc<string>({
        jsonrpc: "2.0",
        id: `${token.symbol}-${address}`,
        method: "eth_call",
        params: [
          {
            to: token.address,
            data,
          },
          "latest",
        ],
      });

      const raw = result ? BigInt(result) : 0n;
      const divisor = 10n ** BigInt(token.decimals);
      const balance = Number(raw) / Number(divisor);
      return [token.symbol, balance] as const;
    }),
  );

  return Object.fromEntries(entries);
}
