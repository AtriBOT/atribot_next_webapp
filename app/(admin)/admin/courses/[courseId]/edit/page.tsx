import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseForm from "../../_components/CourseForm";
import { getCourseById } from "../../_actions";
import { notFound } from "next/navigation";

interface EditCoursePageProps {
  params: {
    courseId: string;
  };
}

export default async function EditCoursePage({ params }: EditCoursePageProps) {
  const { courseId } = await params;
  const course = await getCourseById(parseInt(courseId));

  if (!course) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/courses">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Course</h1>
          <p className="text-gray-500 mt-1">Update course details and settings</p>
        </div>
      </div>

      <CourseForm initialData={course} isEditing />
    </div>
  );
}
