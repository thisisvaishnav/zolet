import Link from "next/link";

const moments = [
  { label: "Seed Studio", body: "Spin entropy into a mnemonic you own." },
  { label: "Wallet Bloom", body: "Derive mirrored Solana + Ethereum stacks." },
  { label: "Read-Only Radar", body: "Query balances through transparent RPC." },
];

const callouts = [
  "Client-side seed handling only",
  "Configurable Solana + Ethereum RPCs",
  "Token lenses for SOL, SPL, ETH, ERC-20",
];

export default function Home() {
  return (
    <main className="relative z-[1] mx-auto flex w-full max-w-6xl flex-col gap-12">
      <section className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="glass-panel p-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1 text-xs uppercase tracking-[0.3em] text-cloud/70">
            Read-Only Wallet Lab
          </div>
          <h1 className="text-5xl font-semibold leading-tight text-cloud sm:text-6xl">
            Generate. Simulate. Observe. Never expose your keys.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cloud/80">
            Zolet lets you architect fresh seed phrases, branch multiple Solana
            and Ethereum wallets, and watch balances through auditable RPC
            tunnels. It is a sandbox for people who prefer experimentation over
            blind trust.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              className="glow-ring inline-flex items-center gap-3 rounded-full border border-neon/40 bg-neon/20 px-6 py-3 text-sm font-semibold text-neon transition hover:bg-neon/30"
              href="/seed"
            >
              Start with a Seed
              <span aria-hidden>→</span>
            </Link>
            <Link
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-cloud/80 hover:text-cloud"
              href="/wallets"
            >
              Open Wallet Radar
              <span aria-hidden>↗</span>
            </Link>
          </div>
        </div>
        <div className="grid-shell relative overflow-hidden p-8">
          <div className="absolute right-8 top-8 flex flex-col items-end text-right font-mono text-xs uppercase tracking-[0.45em] text-cloud/50">
            Zolet
            <span className="text-[0.55rem] tracking-[0.6em]">v0.1</span>
          </div>
          <div className="mt-16 space-y-8">
            {moments.map((item) => (
              <div key={item.label} className="border-l-2 border-plasma pl-6">
                <p className="text-xs uppercase tracking-[0.35em] text-plasma">
                  {item.label}
                </p>
                <p className="mt-2 text-lg text-cloud">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 text-center font-mono text-xs text-cloud/70">
            <div>
              <p className="text-3xl font-semibold text-cloud">24</p>
              <p>word entropy</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-cloud">08</p>
              <p>wallet arcs</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-cloud">02</p>
              <p>RPC pipes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="glass-panel grid gap-8 p-10 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.5em] text-cloud/60">
            Why another wallet?
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-cloud">
            Because experimentation deserves a calm, observable surface.
          </h2>
          <p className="mt-4 text-cloud/75">
            Everything in Zolet stays local: mnemonics remain in your tab,
            wallet derivations are deterministic, and RPC calls never mutate
            chain state. It is a diagnostic companion, not a custody product.
          </p>
        </div>
        <div className="grid gap-4">
          {callouts.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
            >
              <span className="text-cloud/85">{item}</span>
              <span className="text-neon">◎</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
