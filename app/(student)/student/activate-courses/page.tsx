
import CourseCard from "../../components/course-card";
import { courses } from "@/lib/demo-data";

export default function ActivateCourses() {
  const activatedCourses = courses.filter((course) => course.isActivated);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Active Courses</h1>
        <p className="text-gray-600">Continue your learning journey!</p>
      </div>

      {activatedCourses.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {activatedCourses.map((course) => (
            <CourseCard key={course.id} course={course} showLessons />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-12">
          No active courses yet! Activate a course to get started.
        </p>
      )}
    </div>
  );
}
