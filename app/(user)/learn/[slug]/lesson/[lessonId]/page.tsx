"use client";

import { use } from "react";
import { getCourseBySlug, Course, Lesson } from "../../../course";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Play, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function LessonPage({ 
  params 
}: { 
  params: Promise<{ slug: string; lessonId: string }> 
}) {
  const resolvedParams = use(params);
  const course = getCourseBySlug(resolvedParams.slug);
  const currentLessonId = parseInt(resolvedParams.lessonId);

  if (!course) {
    notFound();
  }

  const currentLessonIndex = course.lessons.findIndex(
    (lesson: Lesson) => lesson.id === currentLessonId
  );

  if (currentLessonIndex === -1) {
    notFound();
  }

  const currentLesson = course.lessons[currentLessonIndex];
  const previousLesson = course.lessons[currentLessonIndex - 1];
  const nextLesson = course.lessons[currentLessonIndex + 1];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Video Player */}
          <div className="lg:col-span-2 space-y-4">
            {/* Video Player */}
            <div className="bg-black rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                {currentLesson.videoUrl ? (
                  <iframe
                    src={`${currentLesson.videoUrl}?autoplay=true`}
                    className="w-full h-full"
                    allowFullScreen
                    allow="autoplay"
                    title={currentLesson.title}
                  />
                ) : (
                  <div className="text-white text-center p-8">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-gray-400">Video coming soon</p>
                  </div>
                )}
              </div>
            </div>

            {/* Lesson Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {currentLesson.title}
                  </h1>
                  <p className="text-sm text-gray-600">
                    Lesson {currentLesson.id} of {course.lessonCount} • {currentLesson.duration}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {currentLesson.description}
              </p>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                {previousLesson ? (
                  <Link
                    href={`/learn/${course.slug}/lesson/${previousLesson.id}`}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Link>
                ) : (
                  <div />
                )}
                
                {nextLesson ? (
                  <Link
                    href={`/learn/${course.slug}/lesson/${nextLesson.id}`}
                  >
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Next Lesson
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                ) : (
                  <Link href={`/learn/${course.slug}`}>
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Complete Course
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar - Playlist */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-4">
              {/* Playlist Header */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <Link
                  href={`/learn/${course.slug}`}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1 mb-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Course
                </Link>
                <h2 className="font-bold text-gray-900">{course.title}</h2>
                <p className="text-sm text-gray-600">{course.lessonCount} lessons</p>
              </div>

              {/* Lesson List */}
              <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                {course.lessons.map((lesson: Lesson, index: number) => {
                  const isCurrentLesson = lesson.id === currentLessonId;
                  const isCompleted = index < currentLessonIndex;
                  
                  return (
                    <Link
                      key={lesson.id}
                      href={`/learn/${course.slug}/lesson/${lesson.id}`}
                      className={`
                        block p-3 border-b border-gray-100 transition-all
                        ${isCurrentLesson 
                          ? 'bg-blue-50 border-l-4 border-l-blue-600' 
                          : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                        }
                      `}
                    >
                      <div className="flex gap-3">
                        {/* Thumbnail */}
                        <div className="flex-shrink-0 w-24 h-14 rounded overflow-hidden bg-gray-200 relative">
                          <img
                            src={lesson.image}
                            alt={lesson.title}
                            className="w-full h-full object-cover"
                          />
                          {isCurrentLesson && (
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                              <Play className="w-5 h-5 text-white fill-white" />
                            </div>
                          )}
                          {isCompleted && !isCurrentLesson && (
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                              <CheckCircle2 className="w-5 h-5 text-green-400" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-gray-500 mb-1">
                                Lesson {lesson.id}
                              </p>
                              <h3 className={`
                                text-sm font-medium line-clamp-2
                                ${isCurrentLesson ? 'text-blue-600' : 'text-gray-900'}
                              `}>
                                {lesson.title}
                              </h3>
                            </div>
                            <span className="text-xs text-gray-500 flex-shrink-0">
                              {lesson.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
