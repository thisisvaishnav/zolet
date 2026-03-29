"use client";

import { useMemo, useState, ChangeEvent } from "react";
import Link from "next/link";
import { useSeedVault } from "@/lib/hooks";
import {
  deriveEthereumWallets,
  deriveSolanaWallets,
  DerivedWallet,
} from "@/lib/wallets";
import { formatNumber, shorten, timestampLabel } from "@/lib/utils";

const MAX_WALLETS = 6;

type BalanceEntry = {
  native: number | null;
  tokens: Record<string, number>;
  error?: string;
};

type BalanceMap = Record<string, BalanceEntry>;

type BalanceResponse = {
  solana?: BalanceMap;
  ethereum?: BalanceMap;
  timestamp?: number;
};

export default function WalletRadar() {
  const { seedPhrase } = useSeedVault();
  const [solanaCount, setSolanaCount] = useState(3);
  const [ethereumCount, setEthereumCount] = useState(3);
  const [syncing, setSyncing] = useState(false);
  const [balances, setBalances] = useState<BalanceResponse>({
    solana: {},
    ethereum: {},
  });
  const [error, setError] = useState("");

  const solanaWallets = useMemo(() => {
    if (!seedPhrase) return [];
    return deriveSolanaWallets(
      seedPhrase,
      Math.min(solanaCount, MAX_WALLETS),
    );
  }, [seedPhrase, solanaCount]);

  const ethereumWallets = useMemo(() => {
    if (!seedPhrase) return [];
    return deriveEthereumWallets(seedPhrase, Math.min(ethereumCount, MAX_WALLETS));
  }, [seedPhrase, ethereumCount]);

  if (!seedPhrase) {
    return (
      <main className="relative z-[1] mx-auto flex w-full max-w-4xl flex-col gap-6 text-center">
        <div className="glass-panel p-10">
          <p className="text-xs uppercase tracking-[0.6em] text-cloud/60">
            Wallet Radar
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-cloud">
            You need a phrase before you can spawn wallets.
          </h1>
          <p className="mt-3 text-cloud/70">
            Generate a mnemonic inside the Seed Lab, lock it in, then return to map Solana and Ethereum addresses.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/seed"
              className="rounded-full border border-neon/50 bg-neon/10 px-6 py-3 text-sm font-semibold text-neon"
            >
              Go to Seed Lab ↗
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-[1] mx-auto flex w-full max-w-6xl flex-col gap-10">
      <section className="glass-panel flex flex-col gap-6 p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-cloud/60">
              Wallet Radar
            </p>
            <h1 className="text-4xl font-semibold text-cloud">
              Parallel Solana + Ethereum stacks born from one phrase.
            </h1>
          </div>
          <div className="ml-auto flex flex-col text-right text-sm text-cloud/70">
            <span>
              Synced {balances.timestamp ? timestampLabel(balances.timestamp) : "never"}
            </span>
            {error && <span className="text-ember">{error}</span>}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Dial title="Solana Wallets" value={solanaCount} onChange={setSolanaCount} />
          <Dial title="Ethereum Wallets" value={ethereumCount} onChange={setEthereumCount} />
        </div>
        <button
          onClick={() => syncBalances({
            solanaWallets,
            ethereumWallets,
            setBalances,
            setError,
            setSyncing,
          })}
          className="w-full rounded-2xl border border-plasma/40 bg-plasma/20 px-6 py-4 text-center text-lg font-semibold text-plasma hover:bg-plasma/30 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={syncing || (!solanaWallets.length && !ethereumWallets.length)}
        >
          {syncing ? "Syncing RPC feeds…" : "Pull Balances"}
        </button>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <WalletColumn
          title="Solana"
          wallets={solanaWallets}
          balances={balances.solana ?? {}}
          accent="text-neon"
        />
        <WalletColumn
          title="Ethereum"
          wallets={ethereumWallets}
          balances={balances.ethereum ?? {}}
          accent="text-plasma"
        />
      </section>
    </main>
  );
}

function Dial({
  title,
  value,
  onChange,
}: {
  title: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="grid-shell flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm uppercase tracking-[0.4em] text-cloud/60">
          {title}
        </p>
        <span className="text-2xl font-semibold text-cloud">{value}</span>
      </div>
      <input
        type="range"
        min={1}
        max={MAX_WALLETS}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(Number(event.target.value))
        }
        className="w-full"
        style={{ accentColor: "var(--neon)" }}
      />
    </div>
  );
}

function WalletColumn({
  title,
  wallets,
  balances,
  accent,
}: {
  title: string;
  wallets: DerivedWallet[];
  balances: BalanceMap;
  accent: string;
}) {
  return (
    <div className="glass-panel h-full p-6">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.5em] text-cloud/60">
          {title}
        </p>
        <span className={`text-sm font-semibold ${accent}`}>
          {wallets.length} wallets
        </span>
      </div>
      <div className="mt-4 space-y-4">
        {wallets.map((wallet) => (
          <div key={wallet.address} className="grid-shell p-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-cloud/60">
                {wallet.label}
              </span>
              <span className="font-mono text-sm text-cloud/80">
                {shorten(wallet.address)}
              </span>
            </div>
            <BalanceRows entry={balances[wallet.address]} />
          </div>
        ))}
        {wallets.length === 0 && (
          <p className="text-sm text-cloud/60">
            Adjust the dials above to spawn wallets for this chain.
          </p>
        )}
      </div>
    </div>
  );
}

function BalanceRows({ entry }: { entry?: BalanceEntry }) {
  if (!entry) {
    return (
      <p className="mt-3 text-sm text-cloud/50">
        No data. Pull balances to inspect RPC output.
      </p>
    );
  }

  if (entry.error) {
    return (
      <p className="mt-3 text-sm text-ember">{entry.error}</p>
    );
  }

  return (
    <div className="mt-4 space-y-2 text-sm">
      <div className="flex items-center justify-between">
        <span className="text-cloud/60">Native</span>
        <span className="font-semibold text-cloud">
          {entry.native === null ? "—" : formatNumber(entry.native)}
        </span>
      </div>
      {Object.entries(entry.tokens).map(([symbol, balance]) => (
        <div
          key={symbol}
          className="flex items-center justify-between text-cloud/80"
        >
          <span>{symbol}</span>
          <span>{formatNumber(balance, { maximumFractionDigits: 6 })}</span>
        </div>
      ))}
    </div>
  );
}

async function syncBalances({
  solanaWallets,
  ethereumWallets,
  setBalances,
  setError,
  setSyncing,
}: {
  solanaWallets: DerivedWallet[];
  ethereumWallets: DerivedWallet[];
  setBalances: (payload: BalanceResponse) => void;
  setError: (message: string) => void;
  setSyncing: (value: boolean) => void;
}) {
  if (!solanaWallets.length && !ethereumWallets.length) return;
  setSyncing(true);
  setError("");
  try {
    const response = await fetch("/api/balances", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        solanaAddresses: solanaWallets.map((wallet) => wallet.address),
        ethereumAddresses: ethereumWallets.map((wallet) => wallet.address),
      }),
    });

    if (!response.ok) throw new Error("RPC sync failed");
    const payload: BalanceResponse = await response.json();
    setBalances({
      solana: payload.solana ?? {},
      ethereum: payload.ethereum ?? {},
      timestamp: payload.timestamp ?? Date.now(),
    });
  } catch (err) {
    setError((err as Error).message);
  } finally {
    setSyncing(false);
  }
}
