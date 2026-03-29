import { deriveEthereumWallets, deriveSolanaWallets } from "@/lib/wallets";

const PHRASE = "pilot vessel leaf mirror onion ribbon soap champ frost oven secret lab";

describe("wallet derivation", () => {
  it("derives deterministic solana wallets", () => {
    const firstPass = deriveSolanaWallets(PHRASE, 2);
    const secondPass = deriveSolanaWallets(PHRASE, 2);
    expect(firstPass).toEqual(secondPass);
    expect(firstPass[0].address).not.toEqual(firstPass[1].address);
  });

  it("derives deterministic ethereum wallets", () => {
    const firstPass = deriveEthereumWallets(PHRASE, 3);
    const secondPass = deriveEthereumWallets(PHRASE, 3);
    expect(firstPass).toEqual(secondPass);
    expect(firstPass[0].address).toMatch(/^0x/);
  });
});
