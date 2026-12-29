import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { buildJsonLd } from "@/lib/schema";
import { GtmScript, GtmNoScript } from "@/components/tracking/GtmScript";
import { ConsentBanner } from "@/components/tracking/ConsentBanner";
import { AttributionCapture } from "@/components/tracking/AttributionCapture";

// Self-hosted on purpose: Google Fonts sometimes returns URLs without a file
// extension, which crashes next/font/google and breaks the production build.
const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "./fonts/cormorant-latin-normal.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/cormorant-latin-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const inter = localFont({
  variable: "--font-inter",
  src: "./fonts/inter-latin-normal.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.meta.url),
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
  openGraph: {
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    url: siteConfig.meta.url,
    siteName: siteConfig.practice,
    type: "website",
    images: [{ url: siteConfig.meta.ogImage, width: 1200, height: 630, alt: siteConfig.surgeon }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [siteConfig.meta.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#3D2F4A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = buildJsonLd();
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <link rel="preload" as="image" href={siteConfig.authority.portrait} />
        {jsonLd.map((node, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
          />
        ))}
        <GtmScript />
      </head>
      <body>
        <GtmNoScript />
        {children}
        <ConsentBanner />
        <AttributionCapture />
      </body>
    </html>
  );
}
