import { NextResponse } from "next/server";
import { getSolBalance, getSolTokenBalances } from "@/lib/rpc/solana";
import { getEthBalance, getErc20Balances } from "@/lib/rpc/ethereum";

export async function POST(req: Request) {
  const { solanaAddresses = [], ethereumAddresses = [] } =
    await req.json();

  const [solana, ethereum] = await Promise.all([
    resolveSolanaBalances(solanaAddresses),
    resolveEthereumBalances(ethereumAddresses),
  ]);

  return NextResponse.json({ solana, ethereum, timestamp: Date.now() });
}

async function resolveSolanaBalances(addresses: string[]) {
  const entries = await Promise.all(
    addresses.map(async (address) => {
      try {
        const [native, tokens] = await Promise.all([
          getSolBalance(address),
          getSolTokenBalances(address),
        ]);
        return [address, { native, tokens }];
      } catch (error) {
        console.error("solana balance error", error);
        return [address, { native: null, tokens: {}, error: "RPC error" }];
      }
    }),
  );

  return Object.fromEntries(entries);
}

async function resolveEthereumBalances(addresses: string[]) {
  const entries = await Promise.all(
    addresses.map(async (address) => {
      try {
        const [native, tokens] = await Promise.all([
          getEthBalance(address),
          getErc20Balances(address),
        ]);
        return [address, { native, tokens }];
      } catch (error) {
        console.error("ethereum balance error", error);
        return [address, { native: null, tokens: {}, error: "RPC error" }];
      }
    }),
  );

  return Object.fromEntries(entries);
}
