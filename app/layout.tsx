import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { getGameConfig } from "@/lib/gameConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const config = getGameConfig();

export const metadata: Metadata = {
  title: {
    default: config.seo.siteName,
    template: `%s | ${config.seo.siteName}`,
  },
  description: config.seo.description,
  keywords: config.seo.keywords,
  openGraph: {
    type: "website",
    siteName: config.schema.siteName,
    title: config.seo.siteName,
    description: config.seo.description,
    images: [config.social.image],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
          <p>Subnautica 2 Wiki & Guide — Independent fan guide. Not affiliated with Unknown Worlds Entertainment or Krafton.</p>
        </footer>
      </body>
    </html>
  );
}
