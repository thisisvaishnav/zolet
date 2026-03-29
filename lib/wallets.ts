import { Keypair } from "@solana/web3.js";
import { Wallet, keccak256, toUtf8Bytes, getBytes } from "ethers";

export type Chain = "solana" | "ethereum";

export type DerivedWallet = {
  chain: Chain;
  address: string;
  index: number;
  label: string;
};

const SOLANA_LABELS = ["Signal", "Mirror", "Pulse", "Drift", "Quill"];
const ETHEREUM_LABELS = ["Beacon", "Prism", "Flux", "Arc", "Iris"];

function seedBytes(phrase: string, chain: Chain, index: number) {
  const message = `${phrase}|${chain}|${index}`;
  return getBytes(keccak256(toUtf8Bytes(message)));
}

export function deriveSolanaWallets(
  phrase: string,
  count: number,
): DerivedWallet[] {
  return Array.from({ length: count }, (_, i) => {
    const seed = seedBytes(phrase, "solana", i);
    const kp = Keypair.fromSeed(seed);
    return {
      chain: "solana",
      address: kp.publicKey.toBase58(),
      index: i,
      label: SOLANA_LABELS[i % SOLANA_LABELS.length],
    };
  });
}

export function deriveEthereumWallets(
  phrase: string,
  count: number,
): DerivedWallet[] {
  return Array.from({ length: count }, (_, i) => {
    const digest = keccak256(toUtf8Bytes(`${phrase}|ethereum|${i}`));
    const wallet = new Wallet(digest);
    return {
      chain: "ethereum",
      address: wallet.address,
      index: i,
      label: ETHEREUM_LABELS[i % ETHEREUM_LABELS.length],
    };
  });
}
