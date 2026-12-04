import type { Metadata } from "next";
import { Target, Eye, Wrench, BookOpen, Lightbulb, Rocket, Sparkles, Globe, Heart, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | AtriBOT - Free Interactive STEM Simulations",
  description: "AtriBOT is a small remote team building free, interactive, browser-based science and engineering simulations for learners around the world.",
  keywords: ["about AtriBOT", "interactive simulations", "STEM simulations", "virtual lab", "free simulations", "engineering simulations"],
  openGraph: {
    title: "About Us | AtriBOT - Free Interactive STEM Simulations",
    description: "AtriBOT is a small remote team building free, interactive, browser-based science and engineering simulations for learners around the world.",
    type: "website",
    url: "https://atribot.in/about-us",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "AtriBOT - About Us",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | AtriBOT - Free Interactive STEM Simulations",
    description: "AtriBOT is a small remote team building free, interactive, browser-based science and engineering simulations for learners around the world.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default function AboutUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-4 h-4" />
          About Us
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Free <span className="text-blue-600">Interactive Simulations</span> for Everyone
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We're a small group of people working remotely, building interactive science and engineering simulations and giving the world free access to them.
        </p>
      </div>

      {/* Who We Are */}
      <div className="bg-gray-50 rounded-[3rem] p-12 mb-24 border border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
            <Globe className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            <span className="font-orbitron font-bold text-gray-900">Atri<span className="text-blue-600">BOT</span></span> is a small group of people working remotely from different places, united by one simple goal — to make science, technology, engineering, and mathematics learning practical and accessible to anyone, anywhere, for free.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-lg shadow-blue-200">
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-lg leading-relaxed opacity-90">
            To give every learner free access to interactive, browser-based science and engineering simulations — no matter where they are in the world.
          </p>
        </div>
        <div className="bg-teal-600 rounded-[2.5rem] p-10 text-white shadow-lg shadow-teal-200">
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-lg leading-relaxed opacity-90">
            To inspire the next generation of innovators, engineers, and creators through practical, experiment-first STEM learning that anyone can access for free.
          </p>
        </div>
      </div>

      {/* Active Focus Areas */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What We're Working On</h2>
          <p className="text-gray-600">Currently building the future of interactive learning.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Electronics & Circuits", icon: Wrench, color: "orange" },
            { title: "Sensors & Robotics", icon: Brain, color: "teal" },
            { title: "Physics Experiments", icon: Heart, color: "red" },
            { title: "Virtual Labs", icon: Lightbulb, color: "yellow" },
            { title: "Interactive Simulations", icon: BookOpen, color: "blue" },
            { title: "Step-by-Step Guides", icon: Rocket, color: "purple" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-gray-50 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 bg-${item.color}-50 rounded-xl flex items-center justify-center shrink-0`}>
                <item.icon className={`w-6 h-6 text-${item.color}-600`} />
              </div>
              <h3 className="font-bold text-gray-900">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-gray-900 rounded-[3rem] p-12 text-center text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to start experimenting?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Jump into our library of free interactive simulations and learn science and engineering by doing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/simulations">
              <Button variant="primary" size="lg" className="rounded-xl px-10 py-6 text-lg font-bold w-full sm:w-auto">
                Explore Simulations
              </Button>
            </Link>
            <Link href="/contact-us">
              <Button variant="blueOutline" size="lg" >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
