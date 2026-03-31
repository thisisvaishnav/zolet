import { generateMnemonic } from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english.js";

type WordCount = 12 | 24;

const STRENGTH_MAP: Record<WordCount, number> = {
  12: 128,
  24: 256,
};

export function createSeedPhrase(wordCount: WordCount = 12) {
  const strength = STRENGTH_MAP[wordCount];
  return generateMnemonic(wordlist, strength);
}

export function splitPhrase(phrase: string) {
  return phrase.trim().split(/\s+/);
}
