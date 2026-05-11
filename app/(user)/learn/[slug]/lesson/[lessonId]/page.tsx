"use client";

import { useState, use } from "react";
import { getCourseBySlug } from "../../../course";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function LessonPage({ params }: { params: Promise<{ slug: string; lessonId: string }> }) {
  const resolvedParams = use(params);
  const course = getCourseBySlug(resolvedParams.slug);
  const lessonId = parseInt(resolvedParams.lessonId);

  if (!course) {
    notFound();
  }

  const lesson = course.lessons.find((l) => l.id === lessonId);

  if (!lesson || !lesson.videoUrl) {
    notFound();
  }

  const currentLessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const previousLesson = currentLessonIndex > 0 ? course.lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex < course.lessons.length - 1 ? course.lessons[currentLessonIndex + 1] : null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Video Player & Lesson Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-black">
              <iframe
                src={lesson.videoUrl}
                title={lesson.title}
                className="w-full aspect-video"
                allowFullScreen
                allow="autoplay; fullscreen; picture-in-picture"
              />
            </div>

            {/* Lesson Info */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                  Lesson {lesson.id}
                </span>
                <span className="text-sm text-gray-500">{lesson.duration}</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
              <p className="text-gray-600 leading-relaxed">{lesson.description}</p>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-4">
                {previousLesson && (
                  <Link href={`/learn/${course.slug}/lesson/${previousLesson.id}`} className="flex-1">
                    <Button variant="outline" className="w-full rounded-xl">
                      <ChevronLeft className="w-4 h-4 mr-2" /> Previous Lesson
                    </Button>
                  </Link>
                )}
                {nextLesson && (
                  <Link href={`/learn/${course.slug}/lesson/${nextLesson.id}`} className="flex-1">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                      Next Lesson <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            {/* Back to Course */}
            <Link href={`/learn/${course.slug}`}>
              <Button variant="outline" className="rounded-xl">
                <ChevronLeft className="w-4 h-4 mr-2" /> Back to Course
              </Button>
            </Link>
          </div>

          {/* Right Side - Lesson Playlist */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-8 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Course Lessons</h2>
              <div className="space-y-2">
                {course.lessons.map((courseLesson) => (
                  <Link
                    key={courseLesson.id}
                    href={`/learn/${course.slug}/lesson/${courseLesson.id}`}
                    className={`rounded-lg border p-3 transition-all cursor-pointer hover:shadow-md block ${
                      courseLesson.id === lessonId
                        ? "bg-blue-50 border-blue-300"
                        : "bg-white border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <div className="flex gap-3">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0 w-24 h-16 rounded-md overflow-hidden bg-gray-100">
                        <img
                          src={courseLesson.image}
                          alt={courseLesson.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-blue-600">Lesson {courseLesson.id}</span>
                          {courseLesson.id === lessonId && (
                            <PlayCircle className="w-3 h-3 text-blue-600 fill-blue-600" />
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">{courseLesson.title}</h3>
                        <p className="text-xs text-gray-500">{courseLesson.duration}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
