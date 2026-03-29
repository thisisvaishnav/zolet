export type SolanaToken = {
  symbol: string;
  mint: string;
  decimals: number;
};

export type EthereumToken = {
  symbol: string;
  address: `0x${string}`;
  decimals: number;
};

export const SOLANA_TOKENS: SolanaToken[] = [
  {
    symbol: "USDC",
    mint: "EPjFWdd5AufqSSqeM2q2Zk6RrN96Jm6XWZi8xvZxDrv",
    decimals: 6,
  },
  {
    symbol: "BONK",
    mint: "DezXAZ8z7Pnrn7sH5XbpChg7MDQM3oB7Q66Q9AKiYde",
    decimals: 5,
  },
];

export const ETHEREUM_TOKENS: EthereumToken[] = [
  {
    symbol: "USDC",
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    decimals: 6,
  },
  {
    symbol: "DAI",
    address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
    decimals: 18,
  },
];
