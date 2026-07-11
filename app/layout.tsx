import type { Metadata } from "next";
import "./globals.css";
import ScrollReveal from "@/components/scroll-reveal";

const fullName = "Andreas Mardohar Kristianto";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${fullName} — Portfolio`, template: `%s | ${fullName}` },
  description: "Digital work, experiments, and thoughts by Andreas Mardohar Kristianto.",
  applicationName: `${fullName} — Portfolio`,
  icons: { icon: [{ url: "/logo.png", type: "image/png" }], apple: "/logo.png" },
  openGraph: { type: "website", siteName: fullName, title: `${fullName} — Portfolio`, description: "Digital work, experiments, and thoughts by Andreas Mardohar Kristianto." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ScrollReveal />{children}</body></html>;
}
