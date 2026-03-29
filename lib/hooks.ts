"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "zolet-seed";

type VaultPayload = {
  seedPhrase: string;
  wordCount: 12 | 24;
};

function readVault(): VaultPayload {
  if (typeof window === "undefined") {
    return { seedPhrase: "", wordCount: 12 };
  }

  const cached = window.localStorage.getItem(STORAGE_KEY);
  if (!cached) return { seedPhrase: "", wordCount: 12 };

  try {
    const parsed = JSON.parse(cached);
    return {
      seedPhrase: parsed.seedPhrase ?? "",
      wordCount: parsed.wordCount ?? 12,
    };
  } catch (error) {
    console.error("Failed to parse stored seed", error);
    return { seedPhrase: "", wordCount: 12 };
  }
}

export function useSeedVault() {
  const initial = readVault();
  const [seedPhrase, setSeedPhrase] = useState(initial.seedPhrase);
  const [wordCount, setWordCount] = useState<12 | 24>(initial.wordCount);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ seedPhrase, wordCount }),
    );
  }, [seedPhrase, wordCount]);

  const clear = () => {
    setSeedPhrase("");
    setWordCount(12);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  };

  return {
    seedPhrase,
    setSeedPhrase,
    wordCount,
    setWordCount,
    clear,
  };
}
