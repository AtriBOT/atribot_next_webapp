import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import LessonForm from "../../../../_components/LessonForm";
import { getLessonById } from "../../../../_actions";
import { notFound } from "next/navigation";

interface EditLessonPageProps {
  params: {
    courseId: string;
    lessonId: string;
  };
}

export default async function EditLessonPage({ params }: EditLessonPageProps) {
  const { courseId, lessonId } = await params;
  const lesson = await getLessonById(parseInt(lessonId));

  if (!lesson) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={`/admin/courses/${courseId}/lessons`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Lesson</h1>
          <p className="text-gray-500 mt-1">Update lesson content and settings</p>
        </div>
      </div>

      <LessonForm 
        courseId={parseInt(courseId)} 
        initialData={lesson} 
        isEditing 
      />
    </div>
  );
}
