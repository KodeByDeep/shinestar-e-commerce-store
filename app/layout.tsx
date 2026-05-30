import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "ShineStar | Jewellery, Hair Accessories & Clothing",
    template: "%s | ShineStar",
  },
  description:
    "Beautiful jewellery, hair accessories and clothing for every occasion. Free delivery on orders over £75. 30-day returns. Shop the latest trends at ShineStar.",
  keywords: [
    "jewellery", "hair accessories", "clothing", "necklaces", "earrings",
    "bracelets", "hair clips", "scrunchies", "dresses", "blazers",
    "women's fashion", "UK fashion", "affordable jewellery", "ShineStar",
  ],
  authors: [{ name: "ShineStar" }],
  creator: "ShineStar",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://shinestar.com",
    siteName: "ShineStar",
    title: "ShineStar | Jewellery, Hair Accessories & Clothing",
    description: "Beautiful jewellery, hair accessories and clothing for every occasion. Free delivery over £75.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShineStar | Jewellery, Hair Accessories & Clothing",
    description: "Beautiful jewellery, hair accessories and clothing for every occasion.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-white antialiased">
        <Providers>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main className="flex-1">
            <Suspense fallback={null}>{children}</Suspense>
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
