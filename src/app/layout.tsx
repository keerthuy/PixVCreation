import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Inter,
  Noto_Sans_Tamil,
  Noto_Serif_Tamil,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SITE_CONFIG } from "@/data/content";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-noto-serif-tamil",
  subsets: ["tamil"],
  weight: ["400", "600"],
  display: "swap",
});

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-sans-tamil",
  subsets: ["tamil"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline} | ${SITE_CONFIG.locationShort}`,
  description:
    "Pix V Creations is a photography and videography studio in Point Pedro, Jaffna, Sri Lanka — weddings, heirloom photo albums, puberty ceremonies, model shoots, product photography, graphic design, and digital invitations.",
  keywords: [
    "Pix V Creations",
    "PixV Creations",
    "Jaffna photography",
    "Point Pedro photographer",
    "Tamil wedding photography Sri Lanka",
    "photo albums Jaffna",
    "videography Jaffna",
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description:
      "Editorial photography, cinematic videography, and heirloom photo albums in Point Pedro, Jaffna, Sri Lanka.",
    type: "website",
    locale: "en_LK",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.name,
  description:
    "Photography and videography studio specializing in weddings, heirloom photo albums, family milestones, model shoots, product photography, graphic design, and digital invitations.",
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Point Pedro",
    addressRegion: "Jaffna",
    addressCountry: "LK",
  },
  areaServed: ["Point Pedro", "Jaffna", "Sri Lanka"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${notoSerifTamil.variable} ${notoSansTamil.variable} antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="video"
          href="/videos/intro.mp4"
          type="video/mp4"
        />
      </head>
      <body className="min-h-screen bg-bg text-text font-sans selection:bg-accent/30 selection:text-text">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <div className="film-grain" aria-hidden="true" />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
