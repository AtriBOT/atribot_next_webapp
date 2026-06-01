import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs'
import { Nunito, Orbitron } from 'next/font/google'
import IKProvider from "@/components/ImageKitProvider";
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
            {children}
          </body>
        </IKProvider>
      </ClerkProvider>
    </html>
  );
}
