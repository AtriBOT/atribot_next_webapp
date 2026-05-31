

import Hero from "./components/hero";
import FeaturedKits from "./components/FeaturedKits";
import PopularCourses from "./components/PopularCourses";
import LatestProjects from "./components/LatestProjects";
import LatestTutorials from "./components/LatestTutorials";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <div className="min-h-screen">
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
