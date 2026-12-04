import type { Metadata } from "next";
import { Target, Eye, Wrench, BookOpen, Lightbulb, Rocket, Users, Sparkles, Globe, Heart, GraduationCap, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | AtriBOT - Interactive STEM Simulations",
  description: "Learn about AtriBOT's mission to make science and engineering learning accessible, creative, and hands-on through interactive, browser-based simulations. Meet our founders and discover our story.",
  keywords: ["AtriBOT founders", "about AtriBOT", "interactive simulations", "STEM simulations", "virtual lab", "engineering simulations"],
  openGraph: {
    title: "About Us | AtriBOT - Interactive STEM Simulations",
    description: "Learn about AtriBOT's mission to make science and engineering learning accessible, creative, and hands-on through interactive, browser-based simulations. Meet our founders and discover our story.",
    type: "website",
    url: "https://atribot.in/about-us",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "AtriBOT - Our Story",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | AtriBOT - Interactive STEM Simulations",
    description: "Learn about AtriBOT's mission to make science and engineering learning accessible, creative, and hands-on through interactive, browser-based simulations. Meet our founders and discover our story.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default function AboutUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-4 h-4" />
          Our Journey
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Our <span className="text-blue-600">Story</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Making science and engineering learning a fun, practical, and accessible adventure through interactive, browser-based simulations.
        </p>
      </div>

      {/* Main Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-lg mb-2">
            <Rocket className="w-5 h-5" />
            The Spark of Innovation
          </div>
          <p className="text-lg text-gray-600 leading-relaxed">
            The journey of <span className="font-orbitron font-bold text-gray-900">Atri<span className="text-blue-600">BOT</span></span> started with a shared vision to make science, technology, and engineering learning more practical and accessible for students.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            The idea began with <span className="font-bold text-gray-900">Harsha</span>, who has more than 10 years of experience teaching robotics to children and helping students learn through hands-on experiments.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            During that time, Harsha met <span className="font-bold text-gray-900">Jaya Krishna</span>, who was exploring 3D printing and CAD design while studying B.Tech. At the same time, Harsha was also designing circuits and interactive educational content for students.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Later, Jaya Krishna introduced <span className="font-bold text-gray-900">Uday Kiran</span>, a B.Tech 3rd-year student from GMR Institute of Technology (GMRIT), who shared the same passion for technology, education, and innovation.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed font-semibold text-gray-900">
            After several discussions and planning sessions, all three came together to build AtriBOT as a modern interactive STEM simulation platform.
          </p>
        </div>
        <div className="relative">
          <div className="aspect-square bg-blue-50 rounded-3xl overflow-hidden flex items-center justify-center p-12">
            <div className="grid grid-cols-2 gap-4">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-sm flex items-center justify-center animate-float">
                <Brain className="w-16 h-16 text-blue-600" />
              </div>
              <div className="w-32 h-32 bg-white rounded-2xl shadow-sm flex items-center justify-center animate-float [animation-delay:1s]">
                <Wrench className="w-16 h-16 text-blue-600" />
              </div>
              <div className="w-32 h-32 bg-white rounded-2xl shadow-sm flex items-center justify-center animate-float [animation-delay:0.5s]">
                <Lightbulb className="w-16 h-16 text-blue-600" />
              </div>
              <div className="w-32 h-32 bg-white rounded-2xl shadow-sm flex items-center justify-center animate-float [animation-delay:1.5s]">
                <GraduationCap className="w-16 h-16 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs">
            <p className="text-sm font-medium text-gray-600 italic">
              "Our goal is to help students learn science and engineering in a simple, creative, and practical way — right in their browser."
            </p>
          </div>
        </div>
      </div>

      {/* Name Origin Section */}
      <div className="bg-gray-50 rounded-[3rem] p-12 mb-24 border border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
            <Globe className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What's in a Name?</h2>
          <p className="text-2xl font-orbitron font-bold text-gray-900 mb-4">
            Atri + BOT = <span className="text-blue-600">AtriBOT</span>
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            The name was selected by Jaya Krishna to represent innovation, robotics, and futuristic learning. It combines <span className="font-semibold text-gray-900">"Atri"</span>, inspired by a Sanskrit word, with <span className="font-semibold text-gray-900">"Bot"</span> from Robot.
          </p>
        </div>
      </div>

      {/* Founders Section */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Founders</h2>
          <p className="text-gray-600">The creative minds building the future of STEM education.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Mr. Harsha",
              role: "Robotics Educator",
              desc: "10+ years of experience teaching robotics to children and designing hands-on learning experiences.",
              icon: Users,
              color: "blue"
            },
            {
              name: "Jaya Krishna",
              role: "3D & CAD Specialist",
              desc: "CAD design and 3D printing expert, passionate about turning complex ideas into simple, visual learning experiences.",
              icon: Wrench,
              color: "purple"
            },
            {
              name: "Uday Kiran",
              role: "STEM Enthusiast",
              desc: "B.Tech 3rd-year student at GMRIT with a deep passion for technology, education, and innovation.",
              icon: Lightbulb,
              color: "orange"
            }
          ].map((founder, i) => (
            <div key={i} className="group bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className={`w-16 h-16 bg-${founder.color}-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <founder.icon className={`w-8 h-8 text-${founder.color}-600`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{founder.name}</h3>
              <p className={`text-sm font-bold text-${founder.color}-600 mb-4 uppercase tracking-wider`}>{founder.role}</p>
              <p className="text-gray-500 leading-relaxed italic text-sm">"{founder.desc}"</p>
            </div>
          ))}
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
            To make science and engineering learning accessible, creative, and hands-on for every student through interactive, browser-based simulations.
          </p>
        </div>
        <div className="bg-teal-600 rounded-[2.5rem] p-10 text-white shadow-lg shadow-teal-200">
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
          <p className="text-lg leading-relaxed opacity-90">
            To inspire the next generation of innovators, engineers, and creators through practical, experiment-first STEM learning.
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
            Jump into our library of interactive simulations and learn science and engineering by doing.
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
