import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// ---- Global SEO Metadata ----
// These apply to every page unless a page overrides them
export const metadata: Metadata = {
  // %s is replaced by the page-level title
  title: {
    default: "ShopNext — Premium Online Shopping",
    template: "%s | ShopNext",
  },
  description:
    "Shop premium beauty, fragrances, furniture and groceries at ShopNext. Fast delivery, easy returns and unbeatable prices.",
  keywords: [
    "online shopping",
    "beauty products",
    "fragrances",
    "furniture",
    "groceries",
    "ecommerce",
  ],
  authors: [{ name: "ShopNext" }],
  creator: "ShopNext",
  // Canonical base URL — change to your actual domain
  metadataBase: new URL("https://shopnext.vercel.app"),
  // Open Graph — controls how links look when shared on social media
  openGraph: {
    type: "website",
    siteName: "ShopNext",
    title: "ShopNext — Premium Online Shopping",
    description:
      "Shop premium beauty, fragrances, furniture and groceries at ShopNext.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ShopNext — Premium Online Shopping",
      },
    ],
  },
  // Twitter card
  twitter: {
    card: "summary_large_image",
    title: "ShopNext — Premium Online Shopping",
    description:
      "Shop premium beauty, fragrances, furniture and groceries at ShopNext.",
    images: ["/og-image.png"],
  },
  // Tell search engines to index and follow links
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to image CDN — reduces DNS lookup time */}
        <link rel="preconnect" href="https://cdn.dummyjson.com" />
        <link rel="dns-prefetch" href="https://cdn.dummyjson.com" />
      </head>
      <body>
        <CartProvider>
          <Navbar />
          <main style={{ minHeight: "calc(100vh - 64px - 200px)" }}>
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
