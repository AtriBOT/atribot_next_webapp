import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs'
import {Nunito} from 'next/font/google'
import "./globals.css";

export const metadata: Metadata = {
  title: "AtriBOT",
  description: "brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects designed for curious young minds.",
};

const nunito = Nunito({
  subsets: ['latin'],
})



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkProvider>
      <body className={`${nunito.className} min-h-full flex flex-col`}>
          {children}
        </body>
        </ClerkProvider>  
    </html>
  );
}
