"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { createSeedPhrase, splitPhrase } from "@/lib/seed";
import { useSeedVault } from "@/lib/hooks";
import { timestampLabel } from "@/lib/utils";

const WORD_COUNTS: Array<12 | 24> = [12, 24];

export default function SeedLab() {
  const { seedPhrase, setSeedPhrase, wordCount, setWordCount, clear } =
    useSeedVault();
  const [status, setStatus] = useState<string>("");
  const [previewPhrase, setPreviewPhrase] = useState(() =>
    createSeedPhrase(wordCount),
  );
  const activePhrase = seedPhrase || previewPhrase;
  const words = useMemo(() => splitPhrase(activePhrase), [activePhrase]);

  const handleGenerate = () => {
    const next = createSeedPhrase(wordCount);
    setSeedPhrase(next);
    setStatus(`Seed refreshed • ${timestampLabel()}`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activePhrase);
      setStatus("Seed copied to clipboard");
      setTimeout(() => setStatus(""), 3000);
    } catch (copyError) {
      console.error("Clipboard blocked", copyError);
      setStatus("Clipboard blocked");
    }
  };

  const handleWordCount = (count: 12 | 24) => {
    setWordCount(count);
    setSeedPhrase("");
    setPreviewPhrase(createSeedPhrase(count));
  };

  return (
    <main className="relative z-[1] mx-auto flex w-full max-w-5xl flex-col gap-10">
      <header className="glass-panel flex flex-col gap-6 p-8">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.5em] text-cloud/60">
          Seed Lab
          <span className="inline-flex rounded-full border border-white/20 px-3 py-1 text-[10px] tracking-[0.4em] text-cloud/70">
            Read Only
          </span>
        </div>
        <h1 className="text-4xl font-semibold text-cloud">
          Keep entropy visible. Generate phrases without ever sending them to a server.
        </h1>
        <p className="text-cloud/70">
          The mnemonic lives entirely in this tab. Flip word counts, pin a phrase, then head to the wallet radar.
        </p>
        <div className="flex flex-wrap gap-3">
          {WORD_COUNTS.map((count) => (
            <button
              key={count}
              onClick={() => handleWordCount(count)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                wordCount === count
                  ? "border-neon/70 bg-neon/10 text-neon"
                  : "border-white/20 text-cloud/60 hover:text-cloud"
              }`}
            >
              {count} WORDS
            </button>
          ))}
        </div>
      </header>

      <section className="glass-panel p-8">
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleGenerate}
            className="rounded-full border border-plasma/50 bg-plasma/20 px-5 py-2 text-sm font-semibold text-plasma transition hover:bg-plasma/30"
          >
            Generate Phrase
          </button>
          <button
            onClick={handleCopy}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-cloud/80 hover:text-cloud"
          >
            Copy Phrase
          </button>
          <button
            onClick={clear}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-cloud/60 hover:text-ember"
          >
            Reset Vault
          </button>
          <Link
            href="/wallets"
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-neon/50 bg-neon/10 px-5 py-2 text-sm font-semibold text-neon"
          >
            Send to Wallets ↗
          </Link>
        </div>
        {status && <p className="mt-4 text-xs text-cloud/60">{status}</p>}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {words.map((word, idx) => (
            <div
              key={word + idx}
              className="grid-shell flex items-center justify-between pr-4 pl-3 py-3 font-mono text-base text-cloud"
            >
              <span className="text-cloud/50">{String(idx + 1).padStart(2, "0")}</span>
              <span>{word}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
