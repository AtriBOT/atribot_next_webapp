"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseForm from "../_components/CourseForm";

export default function CreateCoursePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/courses">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Course</h1>
          <p className="text-gray-500 mt-1">Add a new course to your curriculum</p>
        </div>
      </div>

      <CourseForm />
    </div>
  );
}
