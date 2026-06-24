import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SECDEP — St. Elizabeth Community Development Program",
    template: "%s | SECDEP",
  },
  description:
    "St. Elizabeth Community Development Program, Inc. (SECDEP) — Empowering Filipino communities through microfinance, livelihood training, and sustainable development since 1997. Based in Iloilo City, Philippines.",
  keywords: [
    "SECDEP",
    "microfinance",
    "community development",
    "Iloilo",
    "Philippines",
    "livelihood training",
    "micro-entrepreneurship",
    "NGO",
  ],
  authors: [{ name: "SECDEP" }],
  openGraph: {
    title: "SECDEP — St. Elizabeth Community Development Program",
    description:
      "Empowering Filipino communities through microfinance and sustainable development.",
    type: "website",
    locale: "en_PH",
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
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-body" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
