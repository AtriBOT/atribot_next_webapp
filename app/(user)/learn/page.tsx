
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coursesData } from "./course";
import { Button } from "@/components/ui/button";

export default function Learn() {
  return (
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Learn</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-24 h-1 bg-blue-600 rounded-full"></div>
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find video lessons and tutorials here to help you learn.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesData.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                {/* Image - 16:9 ratio */}
                <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {course.description}
                  </p>

                  {/* Button */}
                  <Link href={`/learn/${course.slug}`} className="block mt-4">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-300 flex items-center justify-center gap-2 group">
                      Start Learning
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
    </div>
  );
}