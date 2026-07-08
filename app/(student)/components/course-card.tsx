import Link from "next/link";
import { ArrowRight, BookOpen, Clock, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseCardProps {
  course: {
    id: any;
    name: string;
    thumbnail?: string;
    image?: string;
    slug?: string;
    description?: string;
    progress?: number;
    lessons?: any[];
  };
  showLessons?: boolean;
}

export default function CourseCard({ course, showLessons = false }: CourseCardProps) {
  return (
    <div key={course.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      <div className="aspect-video relative overflow-hidden bg-gray-100">
        {course.image || course.thumbnail ? (
          <img
            src={course.image || course.thumbnail || ""}
            alt={course.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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

      <div className="p-2 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
          {course.name}
        </h3>
        <p className="text-gray-500 text-sm mb-2 line-clamp-3 flex-grow leading-relaxed">
          {course.description}
        </p>
          
          <Link className="w-full" href={course.slug ? `/courses/${course.slug}` : "#"}>
            <Button variant="primary" size="sm" className="w-full">
              Continue Learning
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
      </div>
    </div>
  );
}
