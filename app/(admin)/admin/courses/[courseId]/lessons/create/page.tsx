"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import LessonForm from "../../../_components/LessonForm";

interface CreateLessonPageProps {
  params: Promise<{
    courseId: string;
  }>;
}

export default function CreateLessonPage({ params }: CreateLessonPageProps) {
  const { courseId } = use(params);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={`/admin/courses/${courseId}/lessons`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Lesson</h1>
          <p className="text-gray-500 mt-1">Add a new lesson to this course</p>
        </div>
      </div>

      <LessonForm courseId={parseInt(courseId)} />
    </div>
  );
}
