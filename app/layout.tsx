import type { Metadata } from "next";
import {Nunito } from "next/font/google";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import "./globals.css";

const nunito = Nunito();


export const metadata: Metadata = {
  title: "AtriBOT",
  description: "brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects designed for curious young minds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     
      <body className={`${nunito.className} min-h-full flex flex-col`}>
       <ClerkProvider>
          {children}
        </ClerkProvider>  
        </body>
    </html>
  );
}
