import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs'
import { Nunito, Orbitron } from 'next/font/google'
import IKProvider from "@/components/ImageKitProvider";
import NextTopLoader from 'nextjs-toploader';
import "./globals.css";

export const metadata: Metadata = {
  title: "AtriBOT",
  description: "brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects designed for curious young minds.",
};

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
})



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${orbitron.variable}`}>
      <ClerkProvider>
        <IKProvider>
          <body className={`${nunito.className} min-h-full flex flex-col`}>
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
            {children}
          </body>
        </IKProvider>
      </ClerkProvider>
    </html>
  );
}
