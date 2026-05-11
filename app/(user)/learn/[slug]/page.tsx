"use client";

import { use } from "react";
import { getCourseBySlug } from "../course";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PlayCircle, ShoppingCart, Package } from "lucide-react";
import Link from "next/link";

export default function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const course = getCourseBySlug(resolvedParams.slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Course Overview (Sticky on Desktop) */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-18 space-y-6">

              {/* Course Info Card */}
              <div className="bg-white rounded-2xl border border-gray-200 space-y-4">
              <img
                  src={course.image}
                  alt={course.title}
                  className="w-full aspect-video object-cover rounded-t-2xl"
                />
                <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                <p className="text-gray-600 text-sm leading-relaxed">{course.description}</p>
              

                {/* Lesson Count */}
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{course.lessonCount}</span> Lessons
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3 pt-2">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 text-base">
                    <PlayCircle className="w-5 h-5 mr-2" /> Start Learning
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="rounded-xl py-4 text-sm bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 hover:border-blue-300">
                      <Package className="w-4 h-4 mr-2" /> I Have a Kit
                    </Button>
                    <Button variant="outline" className="rounded-xl py-4 text-sm bg-green-50 text-green-600 border-green-200 hover:bg-green-100 hover:border-green-300">
                      <ShoppingCart className="w-4 h-4 mr-2" /> Get the Kit
                    </Button>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Lesson Playlist */}
          <div className="lg:col-span-2">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Course Lessons</h2>
              {course.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/learn/${course.slug}/lesson/${lesson.id}`}
                  className="block"
                >
                  <div className="rounded-lg border p-2 transition-all cursor-pointer hover:shadow-md bg-white border-gray-200 hover:border-blue-300">
                    <div className="flex gap-4">
                      {/* Thumbnail */}
                      <div className="flex-shrink-0 h-20 rounded-md overflow-hidden bg-gray-100">
                        <img
                          src={lesson.image}
                          alt={lesson.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-blue-600">Lesson {lesson.id}</span>
                            </div>
                            <h3 className="font-semibold text-gray-900 text-sm mb-1">{lesson.title}</h3>
                            <p className="text-xs text-gray-600 line-clamp-2">{lesson.description}</p>
                          </div>
                          <div className="flex-shrink-0 text-xs text-gray-500 font-medium">
                            {lesson.duration}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}