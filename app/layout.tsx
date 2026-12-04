import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { ClerkProvider } from "@clerk/nextjs";
import { Nunito, Orbitron } from "next/font/google";
import IKProvider from "@/components/ImageKitProvider";
import NextTopLoader from "nextjs-toploader";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

const siteUrl = "https://atribot.in";
const siteName = "AtriBOT";
const siteDescription = "Interactive STEM and engineering simulations for electronics, sensors, and robotics. Learn by experimenting in your browser with AtriBOT.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1e40af",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AtriBOT | Interactive STEM & Engineering Simulations",
    template: "%s | AtriBOT",
  },
  description: siteDescription,
  keywords: ["interactive simulations", "STEM simulations", "electronics simulator", "circuit simulation", "sensor simulation", "robotics simulation", "virtual lab", "engineering simulations", "education", "AtriBOT"],
  authors: [{ name: "AtriBOT Team", url: siteUrl }],
  creator: "AtriBOT",
  publisher: "AtriBOT",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteName,
    title: "AtriBOT | Interactive STEM & Engineering Simulations",
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/logos/atribot-black.svg`,
        width: 1200,
        height: 630,
        alt: "AtriBOT Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AtriBOT | Interactive STEM & Engineering Simulations",
    description: siteDescription,
    creator: "@atribot",
    images: [`${siteUrl}/logos/atribot-black.svg`],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  verification: {
    google: "xqJzBaZpskWQWZg8LK9ErldbV3rPQ1ur0_4Ec4uDeG8",
  },
};

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const GA_MEASUREMENT_ID = "G-G4XV3HY6B1";
const ADSENSE_CLIENT_ID = "ca-pub-5708798810264201";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "AtriBOT",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logos/atribot-black.svg`,
          width: 1200,
          height: 630,
        },
        sameAs: [
          "https://youtube.com/@atribot",
          "https://twitter.com/atribot",
          "https://instagram.com/atribot",
        ],
        description: siteDescription,
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${siteUrl}/#educational-organization`,
        name: "AtriBOT",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logos/atribot-black.svg`,
          width: 1200,
          height: 630,
        },
        description: siteDescription,
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "AtriBOT",
        url: siteUrl,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${nunito.variable} ${orbitron.variable}`}>
      <body className={`${nunito.className} min-h-full flex flex-col`}>
        <ClerkProvider>
          <IKProvider>
            <NextTopLoader
              color="#3b82f6"
              initialPosition={0.08}
              crawlSpeed={200}
              height={3}
              crawl={true}
              showSpinner={false}
              easing="ease"
              speed={200}
              shadow="0 0 10px #3b82f6,0 0 5px #3b82f6"
            />
            <JsonLd data={structuredData} />
            {children}
          </IKProvider>
        </ClerkProvider>

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;

            gtag('js', new Date());

            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* Google AdSense */}
        <Script
          id="google-adsense"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
