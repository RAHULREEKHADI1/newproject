import type { Metadata } from "next";

// Metadata lives here (server component) since page.tsx is "use client"
export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with ShopNext. We're available 24/7 via email, phone and live chat for order issues, returns, shipping inquiries and more.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
