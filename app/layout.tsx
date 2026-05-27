import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs'
import "./globals.css";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@200..1000&family=Orbitron:wght@400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-nunito min-h-full flex flex-col">
       <ClerkProvider>
          {children}
        </ClerkProvider>  
        </body>
    </html>
  );
}
