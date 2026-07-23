import type { Metadata } from "next";
import Script from "next/script";
import { ClerkProvider } from "@clerk/nextjs";
import { Nunito, Orbitron } from "next/font/google";
import IKProvider from "@/components/ImageKitProvider";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

export const metadata: Metadata = {
  title: "AtriBOT",
  description:
    "Brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects designed for curious young minds.",
};

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const GA_MEASUREMENT_ID = "G-G4XV3HY6B1";
const ADSENSE_CLIENT_ID = "ca-pub-5708798810264201";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${orbitron.variable}`}
    >
      <body className={`${nunito.className} min-h-full flex flex-col`}>
        <ClerkProvider>
          <IKProvider>
            <NextTopLoader />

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