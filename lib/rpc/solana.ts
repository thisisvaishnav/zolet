import { SOLANA_TOKENS } from "@/lib/rpc/constants";

const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL;

if (!SOLANA_RPC_URL) {
  console.warn("SOLANA_RPC_URL is not configured.");
}

type RpcPayload = {
  jsonrpc: "2.0";
  id: string;
  method: string;
  params?: unknown[];
};

async function solanaRpc<T>(payload: RpcPayload) {
  if (!SOLANA_RPC_URL) return null;

  const res = await fetch(SOLANA_RPC_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`Solana RPC error: ${res.status}`);
  const data = (await res.json()) as { result?: T };
  return data.result ?? null;
}

export async function getSolBalance(address: string) {
  const lamports = await solanaRpc<number>({
    jsonrpc: "2.0",
    id: `balance-${address}`,
    method: "getBalance",
    params: [address],
  });
  if (lamports === null) return null;
  return lamports / 1_000_000_000;
}

export async function getSolTokenBalances(address: string) {
  const entries = await Promise.all(
    SOLANA_TOKENS.map(async (token) => {
      const result = await solanaRpc<{
        value: Array<{
          account: {
            data: {
              parsed: {
                info: {
                  tokenAmount: {
                    uiAmount: number;
                  };
                };
              };
            };
          };
        }>;
      }>({
        jsonrpc: "2.0",
        id: `${token.symbol}-${address}`,
        method: "getTokenAccountsByOwner",
        params: [
          address,
          { mint: token.mint },
          { encoding: "jsonParsed" },
        ],
      });

      const balance =
        result?.value?.[0]?.account?.data?.parsed?.info?.tokenAmount?.uiAmount ??
        0;
      return [token.symbol, balance] as const;
    }),
  );

  return Object.fromEntries(entries);
}
