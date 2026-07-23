import type { Metadata } from "next";
import { getAllCourses } from "../../(admin)/admin/courses/_actions";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Star, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Courses | AtriBOT - Learn Robotics & Coding",
  description: "Explore AtriBOT's courses on robotics, electronics, and coding. Step-by-step video tutorials designed to help you master robotics and programming.",
  keywords: ["robotics courses", "coding for kids", "electronics tutorials", "STEM courses for beginners", "AtriBOT courses"],
  openGraph: {
    title: "Courses | AtriBOT - Learn Robotics & Coding",
    description: "Explore AtriBOT's courses on robotics, electronics, and coding. Step-by-step video tutorials designed to help you master robotics and programming.",
    type: "website",
    url: "https://atribot.in/courses",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "AtriBOT - Robotics Courses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Courses | AtriBOT - Learn Robotics & Coding",
    description: "Explore AtriBOT's courses on robotics, electronics, and coding. Step-by-step video tutorials designed to help you master robotics and programming.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default async function Learn() {
  const courses = await getAllCourses();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <BookOpen className="w-4 h-4" />
          Learning Academy
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Master <span className="text-blue-600">Robotics</span> & Coding
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Step-by-step video courses and tutorials designed to guide you through the exciting world of electronics and programming.
        </p>
      </div>

      {courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                {course.image ? (
                  <Image
                    src={course.image}
                    alt={course.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <BookOpen className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <PlayCircle className="w-16 h-16 text-white drop-shadow-lg" />
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                  {course.name}
                </h3>
                <p className="text-gray-500 text-sm mb-8 line-clamp-3 flex-grow leading-relaxed">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto border-t border-gray-50">
                  <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      Self-paced
                    </div>
                  </div>
                  <Link href={`/courses/${course.slug}`}>
                    <Button variant="super" className="px-6 font-bold flex items-center gap-2">
                      Start Learning
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-500">We're currently preparing new learning materials. Stay tuned!</p>
        </div>
      )}
    </div>
  );
}
