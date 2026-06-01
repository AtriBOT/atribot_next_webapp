import { getAllCourses } from "../../(admin)/admin/courses/_actions";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function PopularCourses() {
  const courses = await getAllCourses();
  const popularCourses = courses.slice(0, 3);

  if (popularCourses.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured <span className="text-purple-600">Courses</span>
            </h2>
            <p className="text-lg text-gray-600">
              Structured learning paths designed to take you from beginner to pro in robotics and coding.
            </p>
          </div>
          <Link href="/courses">
            <Button variant="purpleOutline" className="hidden md:flex items-center gap-2">
              Explore All Courses <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCourses.map((course) => (
            <div key={course.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                {course.image ? (
                  <Image
                    src={course.image}
                    alt={course.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <BookOpen className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-md text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm flex items-center gap-1">
                    <Star className="w-3 h-3 fill-blue-600" />
                    Popular
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {course.name}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-grow">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Self-paced
                    </div>
                  </div>
                  <Link href={`/courses/${course.slug}`}>
                    <Button variant="purple" size="sm">
                      Start Learning
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/courses">
            <Button variant="purpleOutline" className="w-full flex items-center justify-center gap-2">
              Explore All Courses <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
