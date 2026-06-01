

import Hero from "./components/hero";
import FeaturedKits from "./components/FeaturedKits";
import PopularCourses from "./components/PopularCourses";
import LatestProjects from "./components/LatestProjects";
import LatestTutorials from "./components/LatestTutorials";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";
import JsonLd from "@/components/seo/JsonLd";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AtriBOT",
    "url": "https://atribot.com",
    "logo": "https://atribot.com/logos/atribot-black.svg",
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
