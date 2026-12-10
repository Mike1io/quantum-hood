import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "./providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticlesBackground } from "@/components/particles-background";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quantumhood.xyz"),
  title: "Quantum Hood | First Quantum Protocol Inscription on Robinhood Chain",
  description:
    "Quantum Hood is the first Quantum Protocol Inscription (QRC-20) launchpad and decentralized terminal on Robinhood Chain (Chain ID 4663). Deploy, mint, and trade immutable on-chain calldata with 100ms FCFS finality.",
  keywords: [
    "Quantum Hood",
    "QHOOD",
    "HOODI",
    "Robinhood Chain",
    "Robinhood Inscriptions",
    "QRC-20",
    "Quantum Protocol Inscription",
    "Robinhood Wallet",
    "Arbitrum Orbit",
    "EVM Calldata Inscriptions",
    "Web3",
  ],
  authors: [{ name: "Quantum Hood Protocol" }],
  icons: {
    icon: [
      { url: "/quantum-hood-logo.png", type: "image/png" },
    ],
    shortcut: "/quantum-hood-logo.png",
    apple: "/quantum-hood-logo.png",
  },
  openGraph: {
    title: "Quantum Hood | First Quantum Protocol Inscription on Robinhood Chain",
    description:
      "Deploy, turbo-mint, and trade native QRC-20 Quantum Protocol Inscriptions on Robinhood Chain with 100ms FCFS finality and sub-cent ETH gas.",
    url: "https://quantumhood.xyz",
    siteName: "Quantum Hood",
    images: [
      {
        url: "/quantum-hood-logo.png",
        width: 1024,
        height: 1024,
        alt: "Quantum Hood — First Quantum Protocol Inscription on Robinhood",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantum Hood | First Quantum Protocol Inscription on Robinhood",
    description:
      "The first native Quantum Protocol Inscription (QRC-20) terminal on Robinhood Chain.",
    creator: "@Quantum_hood",
    site: "@Quantum_hood",
    images: ["/quantum-hood-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#040604] text-white font-sans selection:bg-[#CCFF00] selection:text-black">
        <Providers>
          <ParticlesBackground />
          <Navbar />
          <main className="flex-grow flex flex-col relative z-10">
            {children}
          </main>
          <Footer />
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
