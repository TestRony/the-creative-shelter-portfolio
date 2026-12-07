import type { Metadata } from "next";
import { Caveat, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { MotionPreferencesProvider } from "@/components/providers/MotionPreferences";
import { SectionThemeProvider } from "@/components/providers/SectionThemeProvider";
import { CursorStateManager } from "@/components/cursor/CursorStateManager";
import { CatCursor } from "@/components/cursor/CatCursor";
import { PawTrail } from "@/components/cursor/PawTrail";
import { RoomTransitionProvider } from "@/components/transition/RoomTransitionContext";
import { Navigation } from "@/components/layout/Navigation";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: "/",
    siteName: siteConfig.siteName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.designer.name,
    jobTitle: siteConfig.designer.role,
    url: siteConfig.siteUrl,
    description: siteConfig.seo.description,
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-warm-cream font-sans text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionPreferencesProvider>
          <SectionThemeProvider>
            <CursorStateManager>
              <RoomTransitionProvider>
                <Navigation />
                {children}
                <PawTrail />
                <CatCursor />
              </RoomTransitionProvider>
            </CursorStateManager>
          </SectionThemeProvider>
        </MotionPreferencesProvider>
      </body>
    </html>
  );
}
