import { Suspense } from "react";
import { getCourseBySlug } from "../course";
import { getAllCourses } from "../../../(admin)/admin/courses/_actions";
import { notFound } from "next/navigation";
import { CourseDetailSkeleton } from "@/components/courses/course-skeletons";
import CourseClient from "./CourseClient";

export const dynamic = "force-dynamic";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;

  let courseExists = false;

  try {
    const allCourses = await getAllCourses();
    const dbCourse = allCourses.find(c => c.slug === slug);
    if (dbCourse) {
      courseExists = true;
    }
  } catch (error) {
    console.error("Error checking course in DB:", error);
  }

  if (!courseExists) {
    const mockCourse = getCourseBySlug(slug);
    if (!mockCourse) {
      notFound();
    }
  }

  return (
    <Suspense fallback={<CourseDetailSkeleton />}>
      <CourseClient slug={slug} />
    </Suspense>
  );
}
