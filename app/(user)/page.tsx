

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
  title: "Hands-On Robotics Education for Kids | AtriBOT",
  description: "Hands-on robotics, coding, and electronics learning with DIY STEM kits for kids and teens by AtriBOT.",
  keywords: ["robotics for kids", "electronics for beginners", "STEM education", "coding for kids", "DIY robotics kits", "AtriBOT"],
  openGraph: {
    type: "website",
    title: "Hands-On Robotics Education for Kids | AtriBOT",
    description: "Hands-on robotics, coding, and electronics learning with DIY STEM kits for kids and teens by AtriBOT.",
    url: "https://atribot.in",
    siteName: "AtriBOT",
    images: [
      {
        url: "https://atribot.in/logos/atribot-black.svg",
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
    images: ["https://atribot.in/logos/atribot-black.svg"],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AtriBOT",
    "url": "https://atribot.in",
    "logo": "https://atribot.in/logos/atribot-black.svg",
    "description": "AtriBOT brings robotics and electronics to life with DIY STEM kits, coding challenges, and hands-on projects.",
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
