

import { Target, Eye, Wrench, BookOpen, Lightbulb, Rocket, Users, Heart, Sparkles, GraduationCap, Globe } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="bg-[#f7f7f7] min-h-screen font-nunito pb-20">
      {/* Hero Section */}
      <section className="py-20 bg-white border-b-4 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
                Our <span className="text-[#58cc02]">Story</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 font-bold leading-relaxed mb-8">
                Making robotics and STEM learning a fun adventure for everyone!
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <div className="px-6 py-3 bg-[#1cb0f6] text-white rounded-2xl border-b-4 border-[#1899d6] font-black text-lg">
                  1 Year Journey
                </div>
                <div className="px-6 py-3 bg-[#ffc800] text-white rounded-2xl border-b-4 border-[#e5b400] font-black text-lg">
                  Hands-on Fun
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-center animate-float">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-[#58cc02] rounded-[3rem] border-b-8 border-r-4 border-[#46a302] flex items-center justify-center">
                <Rocket className="w-32 h-32 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Cards */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {/* The Vision */}
            <div className="bg-white p-8 rounded-[2.5rem] border-b-4 border-r-2 border-gray-200 animate-fade-in-up">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-20 h-20 bg-[#ce82ff] rounded-2xl flex items-center justify-center shrink-0 border-b-4 border-[#b571e0]">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 mb-4">The Spark</h3>
                  <p className="text-lg text-gray-600 font-bold leading-relaxed">
                    The journey of <span className="text-[#1cb0f6]">AtriBOT</span> started around one year ago with a shared vision to make robotics and STEM learning more practical and accessible for kids.
                  </p>
                </div>
              </div>
            </div>

            {/* Founders Meet */}
            <div className="bg-white p-8 rounded-[2.5rem] border-b-4 border-r-2 border-gray-200 animate-fade-in-up animation-delay-200">
              <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
                <div className="w-20 h-20 bg-[#ff4b4b] rounded-2xl flex items-center justify-center shrink-0 border-b-4 border-[#e54343]">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <div className="text-right md:text-left">
                  <h3 className="text-2xl font-black text-gray-900 mb-4">Meet the Team</h3>
                  <p className="text-lg text-gray-600 font-bold leading-relaxed mb-4">
                    It began with <span className="text-gray-900">Mr. Harsha</span> (10+ years experience), who then met <span className="text-gray-900">Jaya Krishna</span> (CAD & 3D Printing expert), and later <span className="text-gray-900">Uday Kiran</span> (STEM enthusiast from GMRIT).
                  </p>
                  <p className="text-lg text-gray-600 font-bold leading-relaxed">
                    Together, they combined their passions to build a modern STEM platform.
                  </p>
                </div>
              </div>
            </div>

            {/* The Name */}
            <div className="bg-[#e5f5ff] p-8 rounded-[2.5rem] border-b-4 border-r-2 border-[#b8e2f2] animate-fade-in-up animation-delay-300">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-20 h-20 bg-[#1cb0f6] rounded-2xl flex items-center justify-center shrink-0 border-b-4 border-[#1899d6]">
                  <Globe className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">What's in a Name?</h3>
                  <p className="text-lg text-gray-700 font-bold italic">
                    "Atri" (Sanskrit) + "BOT" (Robot) = AtriBOT
                  </p>
                  <p className="text-gray-600 font-bold mt-2">
                    Representing innovation, robotics, and futuristic learning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 bg-white border-y-4 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Meet Our Founders</h2>
            <p className="text-xl text-gray-600 font-bold">The creative minds behind the bots!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Mr. Harsha", role: "Robotics Educator", icon: Users, color: "#1cb0f6", shadow: "#1899d6", desc: "10+ years of experience teaching robotics to kids." },
              { name: "Jaya Krishna", role: "3D & CAD Designer", icon: Wrench, color: "#ce82ff", shadow: "#b571e0", desc: "Expert in product innovation and design." },
              { name: "Uday Kiran", role: "STEM Creator", icon: Lightbulb, color: "#ff4b4b", shadow: "#e54343", desc: "B.Tech student at GMRIT building the future." }
            ].map((founder, i) => (
              <div key={i} className="group bg-white p-8 rounded-[2.5rem] border-b-8 border-r-4 border-gray-200 hover:translate-y-1 hover:border-b-4 transition-all duration-200 text-center animate-fade-in-up" style={{ animationDelay: `${(i + 1) * 200}ms` }}>
                <div 
                  className="w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border-b-4"
                  style={{ backgroundColor: founder.color, borderBottomColor: founder.shadow }}
                >
                  <founder.icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">{founder.name}</h3>
                <p className="text-lg font-bold mb-4" style={{ color: founder.color }}>{founder.role}</p>
                <p className="text-gray-600 font-bold italic">"{founder.desc}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#58cc02] p-10 rounded-[3rem] border-b-8 border-r-4 border-[#46a302] text-white animate-fade-in-up">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-black mb-4">Our Mission</h3>
              <p className="text-xl font-bold leading-relaxed">
                To make robotics and STEM education accessible, creative, and hands-on for every student through simple learning experiences and DIY innovation.
              </p>
            </div>

            <div className="bg-[#ffc800] p-10 rounded-[3rem] border-b-8 border-r-4 border-[#e5b400] text-white animate-fade-in-up animation-delay-200">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-black mb-4">Our Vision</h3>
              <p className="text-xl font-bold leading-relaxed">
                To inspire the next generation of innovators, engineers, and creators through practical robotics education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Working On */}
      <section className="py-20 bg-white border-t-4 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">What We're Working On</h2>
            <div className="w-24 h-2 bg-[#58cc02] rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "DIY Kits", icon: Wrench, color: "bg-[#1cb0f6]", border: "border-[#1899d6]" },
              { title: "Curriculum", icon: BookOpen, color: "bg-[#ce82ff]", border: "border-[#b571e0]" },
              { title: "Tutorials", icon: Rocket, color: "bg-[#ff4b4b]", border: "border-[#e54343]" },
              { title: "Projects", icon: Heart, color: "bg-[#58cc02]", border: "border-[#46a302]" }
            ].map((item, i) => (
              <div key={i} className="group bg-gray-50 p-6 rounded-[2rem] border-b-4 border-gray-200 hover:bg-white hover:border-[#58cc02] transition-all duration-200 text-center">
                <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4 border-b-4 ${item.border}`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-gray-900">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-[3.5rem] border-b-8 border-r-4 border-gray-200">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
              Ready to start your <span className="text-[#58cc02]">adventure?</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/contact-us"
                className="px-10 py-5 bg-[#58cc02] text-white font-black text-xl rounded-2xl border-b-8 border-[#46a302] active:border-b-0 active:translate-y-2 transition-all hover:bg-[#61e002]"
              >
                Get in Touch
              </a>
              <a
                href="/courses"
                className="px-10 py-5 bg-white text-[#1cb0f6] font-black text-xl rounded-2xl border-2 border-b-8 border-[#1cb0f6] active:border-b-2 active:translate-y-1 transition-all hover:bg-[#f0f9ff]"
              >
                Explore Courses
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}