import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, Space_Grotesk } from "next/font/google";
import MotionRoot from "@/lib/motion/MotionRoot";
import { BRAND } from "@/lib/defaults";
import "./globals.css";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${BRAND.name} | ${BRAND.declaration}`, template: `%s | ${BRAND.name}` },
  description:
    "A Christ-centred urban gospel movement presented by Jeffrey De Rapper. The inaugural edition is on 23 December 2026 at Gospel Light International Church, Nungua.",
  applicationName: BRAND.name,
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} | ${BRAND.declaration}`,
    description: BRAND.slogan,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: BRAND.name, description: BRAND.slogan },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${space.variable} ${inter.variable}`}>
      <body className="min-h-dvh bg-void font-sans text-soft antialiased">
        <MotionRoot />
        {children}
      </body>
    </html>
  );
}
