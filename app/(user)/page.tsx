

import type { Metadata } from "next";
import Hero from "./components/hero";
import FeaturedKits from "./components/FeaturedKits";
import PopularCourses from "./components/PopularCourses";
import LatestProjects from "./components/LatestProjects";
import LatestTutorials from "./components/LatestTutorials";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Learn Robotics & Electronics for Kids & Teens | AtriBOT",
  description: "Discover AtriBOT - the ultimate platform for learning robotics, electronics, and coding. Get DIY STEM kits, interactive projects, and step-by-step tutorials for curious young minds.",
  keywords: ["robotics for kids", "electronics for beginners", "STEM education", "coding for kids", "DIY robotics kits", "AtriBOT"],
  openGraph: {
    title: "Learn Robotics & Electronics for Kids & Teens | AtriBOT",
    description: "Discover AtriBOT - the ultimate platform for learning robotics, electronics, and coding. Get DIY STEM kits, interactive projects, and step-by-step tutorials for curious young minds.",
    type: "website",
    url: "https://atribot.in",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "AtriBOT - Robotics & Electronics for Kids",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Robotics & Electronics for Kids & Teens | AtriBOT",
    description: "Discover AtriBOT - the ultimate platform for learning robotics, electronics, and coding. Get DIY STEM kits, interactive projects, and step-by-step tutorials for curious young minds.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AtriBOT",
    "url": "https://atribot.in",
    "logo": "https://atribot.in/logos/atribot-black.svg",
    "description": "AtriBOT brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects.",
    "sameAs": [
      "https://facebook.com/atribot",
      "https://instagram.com/atribot",
      "https://twitter.com/atribot"
    ]
  };

  return (
    <div className="min-h-screen">
      <JsonLd data={jsonLd} />
      <Hero />
      <FeaturedKits />
      <PopularCourses />
      <WhyChoose />
      <LatestProjects />
      <LatestTutorials />
      <CTA />
    </div>
  );
}
