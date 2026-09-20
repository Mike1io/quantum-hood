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
  metadataBase: new URL('https://zecscriptions.com'),
  title: "Zcash Inscriptions | ZEC-20 Inscription Platform (Noir Wallet)",
  description: "Deploy, mint, and transfer ZEC-20 inscriptions on Zcash Network exclusively with Noir Wallet.",
  keywords: ["Zcash Inscription", "Zcash Network", "Zcash", "ZEC-20", "Noir Wallet", "ZEC", "Privacy Inscriptions", "Web3", "Calldata Inscriptions"],
  authors: [{ name: "Zcash Inscriptions Team" }],
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/noir-logo.svg", type: "image/svg+xml" }
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Zcash Inscriptions | ZEC-20 Protocol on Zcash",
    description: "The premier native inscription deployment, minting and transfer platform on Zcash Network powered by Noir Wallet.",
    url: "https://zecscriptions.com",
    siteName: "Zcash Inscriptions",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Zcash Inscriptions Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zcash Inscriptions | ZEC-20 Inscriptions (Noir Wallet)",
    description: "The native inscription deployment, minting and transfer platform on Zcash Network powered by Noir Wallet.",
    creator: "@zecscription",
    site: "@zecscription",
    images: ["/logo.png"],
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
      <body className="min-h-full flex flex-col bg-[#07080a] text-white font-sans selection:bg-[#F4B728] selection:text-black">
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
