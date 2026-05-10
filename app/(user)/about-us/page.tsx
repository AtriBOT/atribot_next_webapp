

import Image from "next/image";
import { Target, Eye, Wrench, BookOpen, Lightbulb, Rocket, Users, Heart } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 lg:py-32 ">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Building the Future of{" "}
              <span className="text-blue-600">Robotics Learning</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              AtriBOT is a STEM and robotics learning platform created to make hands-on robotics education simple, practical, and exciting for kids.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700 leading-relaxed animate-fade-in-up animation-delay-200">
              <p>
                The journey of <span className="font-semibold text-blue-600">AtriBOT</span> started around one year ago with a shared vision to make robotics and STEM learning more practical and accessible for kids.
              </p>

              <p>
                The idea began with <span className="font-semibold">Mr. Harsha</span>, who has more than 10 years of experience teaching robotics to children and helping students learn through hands-on activities.
              </p>

              <p>
                During that time, Harsha met <span className="font-semibold">Mr. Jaya Krishna</span>, who was exploring 3D printing and CAD design while studying B.Tech. At the same time, Harsha was also working on developing robotics learning kits and educational boards for students.
              </p>

              <p>
                Later, Jaya Krishna introduced <span className="font-semibold">Mr. Uday Kiran</span>, a B.Tech 3rd-year student from GMR Institute of Technology (GMRIT), who shared the same passion for technology, education, and innovation.
              </p>

              <p>
                After several discussions and planning sessions, all three came together to build AtriBOT as a modern STEM and robotics education platform.
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 my-8 border-l-4 border-blue-600">
                <p className="font-medium text-gray-900 mb-2">The name "AtriBOT" was created by combining:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li><span className="font-semibold">"Atri"</span> inspired by a Sanskrit word</li>
                  <li><span className="font-semibold">"Bot"</span> from Robot</li>
                </ul>
                <p className="mt-3 text-sm text-gray-600 italic">The name was selected by Jaya Krishna to represent innovation, robotics, and futuristic learning.</p>
              </div>

              <p className="font-semibold text-gray-900">
                Today, all three founders are actively working together on:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Robotics course curriculum</li>
                <li>DIY robotics learning kits</li>
                <li>STEM education systems</li>
                <li>Hands-on learning experiences</li>
                <li>Educational content and tutorials</li>
              </ul>

              <p className="font-medium text-gray-900 mt-6">
                Their goal is to help students learn robotics in a simple, creative, and practical way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Founders</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Founder 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in-up animation-delay-200">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">Mr.Harsha</h3>
              <p className="text-blue-600 font-medium text-center mb-4">Robotics Educator</p>
              <p className="text-gray-600 text-center leading-relaxed">
                "10+ years of experience teaching robotics and STEM concepts to kids."
              </p>
            </div>

            {/* Founder 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in-up animation-delay-400">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Wrench className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">Jaya Krishna</h3>
              <p className="text-purple-600 font-medium text-center mb-4">3D Printing & CAD Designer</p>
              <p className="text-gray-600 text-center leading-relaxed">
                "Focused on CAD design, 3D printing, and product innovation."
              </p>
            </div>

            {/* Founder 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in-up animation-delay-600">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">Uday Kiran</h3>
              <p className="text-pink-600 font-medium text-center mb-4">Developer & STEM Creator</p>
              <p className="text-gray-600 text-center leading-relaxed">
                "B.Tech student at GMRIT working on educational technology and robotics learning experiences."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-10 animate-fade-in-up">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To make robotics and STEM education accessible, creative, and hands-on for every student through simple learning experiences and DIY innovation.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 md:p-10 animate-fade-in-up animation-delay-200">
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To inspire the next generation of innovators, engineers, and creators through practical robotics education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Work Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We're Working On</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Building innovative tools and resources for hands-on STEM learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up animation-delay-200">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Wrench className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">DIY Robotics Kits</h3>
              <p className="text-gray-600 text-sm">Complete kits for hands-on building and learning</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up animation-delay-300">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">STEM Curriculum</h3>
              <p className="text-gray-600 text-sm">Structured learning paths for all skill levels</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up animation-delay-400">
              <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                <Rocket className="w-7 h-7 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Robotics Tutorials</h3>
              <p className="text-gray-600 text-sm">Step-by-step guides for project building</p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up animation-delay-500">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Learning Projects</h3>
              <p className="text-gray-600 text-sm">Real-world projects for practical experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Join Us in Building the Future
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Be part of our journey to make robotics education accessible and exciting for every child.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
            >
              Get in Touch
            </a>
            <a
              href="/learn"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Explore Courses
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}