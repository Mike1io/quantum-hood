import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "./providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RobinBackground } from "@/components/robin-background";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://fomoinscription.com'),
  title: "Fomo Inscription | SPL-20 Protocol Platform (Solana Network)",
  description: "Deploy, mint, and transfer native SPL-20 inscriptions on Solana Network with Phantom & Solflare Wallets. 400ms finality, zero-contract risk, and ultra-low SOL gas.",
  keywords: ["Fomo Inscription", "Solana Network", "Solana", "SPL-20", "sol-20", "Phantom Wallet", "Solflare Wallet", "Backpack", "Inscriptions", "Web3", "Sealevel Runtime", "Solana Inscriptions"],
  authors: [{ name: "Fomo Inscription Team" }],
  icons: {
    icon: [
      { url: "/fomo-logo.png", type: "image/png" },
      { url: "/solana-logo.svg", type: "image/svg+xml" }
    ],
    shortcut: "/fomo-logo.png",
    apple: "/fomo-logo.png",
  },
  openGraph: {
    title: "Fomo Inscription | SPL-20 Protocol on Solana",
    description: "The premier native inscription deployment, minting and transfer platform on Solana Network powered by Sealevel runtime.",
    url: "https://fomoinscription.com",
    siteName: "Fomo Inscription",
    images: [
      {
        url: "/fomo-logo.png",
        width: 1200,
        height: 630,
        alt: "Fomo Inscription Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fomo Inscription | SPL-20 Inscriptions (Solana Network)",
    description: "The native inscription deployment, minting and transfer platform on Solana Network.",
    creator: "@FomoScription",
    site: "@FomoScription",
    images: ["/fomo-logo.png"],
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
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#06080A] text-white font-sans selection:bg-[#14F195] selection:text-black">
        <Providers>
          <RobinBackground />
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
