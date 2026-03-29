import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-zolet-sans",
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-zolet-mono",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Zolet — Read-Only Wallet Studio",
  description:
    "Generate seed phrases, spin up Solana and Ethereum wallets, and inspect balances through read-only RPC pipes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} h-full`}>
      <body className="min-h-full bg-ink text-cloud antialiased">
        <div className="noise-overlay" />
        <div className="flex min-h-full flex-col px-4 py-6 sm:px-8">
          {children}
        </div>
      </body>
    </html>
  );
}
