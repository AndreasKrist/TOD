import type { Metadata } from "next";
import "./globals.css";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "TOD — Thoughts Of the Day", template: "%s | TOD" },
  description: "A living archive of thoughts, fragments, and ideas by Andre.",
  openGraph: { type: "website", siteName: "Thoughts Of the Day", title: "TOD — Thoughts Of the Day", description: "A living archive of thoughts, fragments, and ideas by Andre." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><ScrollReveal />{children}</body>
    </html>
  );
}
