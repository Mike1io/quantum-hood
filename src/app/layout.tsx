import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL('https://nearinscriptions.com'),
  title: "Near Inscriptions | NRC-20 Protocol on NEAR Protocol",
  description: "Deploy, mint, and transfer native NRC-20 inscriptions on NEAR Protocol with Meteor, MyNearWallet, HERE, Sender, OKX, Bitget & Ledger. 400ms finality and ultra-low NEAR gas.",
  keywords: ["Near Inscriptions", "NEAR Inscriptions", "NEAR Protocol", "NEAR", "NRC-20", "NEAT", "Meteor Wallet", "MyNearWallet", "Sender Wallet", "HERE Wallet", "OKX Wallet", "Bitget Wallet", "Trust Wallet", "Binance Web3", "Inscriptions", "Web3", "Nightshade Sharding"],
  authors: [{ name: "Near Inscriptions Team" }],
  icons: {
    icon: [
      { url: "/near-inscriptions-logo.png", type: "image/png" },
      { url: "/near-icon.svg", type: "image/svg+xml" }
    ],
    shortcut: "/near-inscriptions-logo.png",
    apple: "/near-inscriptions-logo.png",
  },
  openGraph: {
    title: "Near Inscriptions | NRC-20 Protocol on NEAR Protocol",
    description: "The premier native inscription deployment, minting and transfer platform on NEAR Protocol powered by Nightshade sharding.",
    url: "https://nearinscriptions.com",
    siteName: "Near Inscriptions",
    images: [
      {
        url: "/near-inscriptions-logo.png",
        width: 1200,
        height: 1200,
        alt: "Near Inscriptions Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Near Inscriptions | NRC-20 Inscriptions on NEAR",
    description: "The native inscription deployment, minting and transfer platform on NEAR Protocol.",
    creator: "@NearInscript",
    site: "@NearInscript",
    images: ["/near-inscriptions-logo.png"],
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
      <body className="min-h-full flex flex-col bg-[#06080A] text-white font-sans selection:bg-[#00EC97] selection:text-black">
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
