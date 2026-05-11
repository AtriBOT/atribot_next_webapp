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
      <div className="max-w-7xl mx-auto px-8 py-7">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Video Player & Lesson Info (Sticky on Desktop) */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-8 space-y-6">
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
             
            </div>
          </div>

          {/* Right Side - Lesson Playlist */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-8">
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                {/* Course Name and Lesson Progress */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">{course.title}</h2>
                  <p className="text-sm text-gray-600 mt-1">Lesson {currentLessonIndex + 1}/{course.lessons.length}</p>
                </div>
                <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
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
    </div>
  );
}
