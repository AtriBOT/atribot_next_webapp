

import type { Metadata } from "next";
import Hero from "./components/hero";
import FeaturedKits from "./components/FeaturedKits";
import PopularCourses from "./components/PopularCourses";
import LatestProjects from "./components/LatestProjects";
import LatestTutorials from "./components/LatestTutorials";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";
import JsonLd from "@/components/seo/JsonLd";
// import FeaturedProject from "./components/FeaturedProject";
// import BestProjects from "./components/BestProjects";
// import FeaturedMakers from "./components/FeaturedMakers";
//import CategoryProjects from "./components/CategoryProjects";

export const metadata: Metadata = {
   title: "Hands-On Robotics Education for Kids | AtriBOT",
  description: "Hands-on robotics, coding, and electronics learning with DIY STEM kits for kids and teens by AtriBOT.",
  keywords: ["robotics for kids", "electronics for beginners", "STEM education", "coding for kids", "DIY robotics kits", "AtriBOT"],
  openGraph: {
    type: "website",
    title: "Robotics & Electronics Projects | AtriBOT",
    description: "Explore hands-on robotics, electronics, and coding projects. Featured projects, best tutorials, and step-by-step guides for curious young minds.",
    url: "https://atribot.in",
    siteName: "AtriBOT",
    images: [
      {
        url: "https://atribot.in/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "AtriBOT - Robotics & Electronics Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotics & Electronics Projects | AtriBOT",
    description: "Discover AtriBOT projects - featured, best-in-class, and category-wise electronics & robotics projects with complete documentation.",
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
    "description": "AtriBOT brings robotics and electronics to life with DIY STEM projects, coding challenges, and hands-on tutorials.",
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

      {/*
     
      <FeaturedProject />
      <BestProjects />
      <FeaturedMakers />
      <CategoryProjects />
      */}
    </div>
  );
}
