import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "K Force Construction LLC | Premier Window & Storefront Installation NYC",
  description: "K Force Construction LLC - Woman-owned construction company specializing in premium window installations, storefronts, and affordable housing projects in the Bronx and greater NYC area. Quality craftsmanship, professional service.",
  keywords: "construction, window installation, storefront, NYC construction, Bronx contractor, affordable housing, woman-owned business, commercial construction, residential construction",
  authors: [{ name: "K Force Construction LLC" }],
  openGraph: {
    title: "K Force Construction LLC | Premier Window & Storefront Installation NYC",
    description: "Woman-owned construction company specializing in premium window installations, storefronts, and affordable housing projects in NYC.",
    url: "https://kforceconstruction.com",
    siteName: "K Force Construction LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "K Force Construction LLC",
    description: "Premier window & storefront installation in NYC",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
