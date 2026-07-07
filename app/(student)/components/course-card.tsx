
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Course } from "@/lib/demo-data";
import { ChevronRight } from "lucide-react";

interface CourseCardProps {
  course: Course;
  showLessons?: boolean;
}

export default function CourseCard({ course, showLessons = false }: CourseCardProps) {
  return (
    <Card className="rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
      <div className="h-40 overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-1">Level {course.level}</p>
            <h3 className="text-lg font-bold text-gray-800">{course.name}</h3>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{course.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>
        {showLessons && course.lessons.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="font-semibold text-gray-700">Lessons</h4>
            {course.lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span className="font-medium text-gray-800">
                  {lesson.status === "completed" && "✅ "}
                  {lesson.status === "in-progress" && "🟡 "}
                  {lesson.status === "locked" && "🔒 "}
                  {lesson.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button className="w-full bg-blue-600 hover:bg-blue-700">
          Continue Learning
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
