"use client";

import { use, useState, useEffect } from "react";
import { getCourseBySlug, Course, Lesson } from "../../../course";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Play, CheckCircle2, ChevronLeft, ChevronRight, Lock, LockOpen } from "lucide-react";
import Link from "next/link";
import { LicenseKeyModal } from "@/components/license-key-modal";
import { hasValidLicense } from "@/lib/license-key";

export default function LessonPage({ 
  params 
}: { 
  params: Promise<{ slug: string; lessonId: string }> 
}) {
  const resolvedParams = use(params);
  const course = getCourseBySlug(resolvedParams.slug);
  const currentLessonId = parseInt(resolvedParams.lessonId);
  const [hasValidKey, setHasValidKey] = useState(false);
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);

  useEffect(() => {
    setHasValidKey(hasValidLicense());
  }, []);

  const handleLicenseSuccess = () => {
    setHasValidKey(true);
  };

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
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-0 py-0 md:px-6 md:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content - Video Player */}
            <div className="lg:col-span-2">
                {/* Video Player */}

                  <div className="aspect-video bg-gray-900 flex items-center justify-center mx-auto relative">
                  {currentLesson.isPremium && !hasValidKey ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/95 z-10">
                      <Lock className="w-16 h-16 text-gray-400 mb-4" />
                      <h3 className="text-white text-xl font-semibold mb-2">Premium Content</h3>
                      <p className="text-gray-400 text-center mb-6 px-8">
                        This video requires a valid license key to access. Enter your kit's license key to unlock all lessons.
                      </p>
                      <Button
                        onClick={() => setIsLicenseModalOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Enter License Key
                      </Button>
                    </div>
                  ) : currentLesson.videoUrl ? (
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

                {/* Lesson Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        {currentLesson.title}
                      </h1>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {currentLesson.description}
                  </p>
                </div>

            </div>

            {/* Sidebar - Playlist */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Link href={`/learn/${course.slug}`}>
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </Link>
                <h1 className="text-xl font-bold text-gray-900">{course.title}</h1>
              </div>
              {/* Lesson List */}
              <div>
                  {[...course.lessons].sort((a, b) => a.order - b.order).map((lesson: Lesson, index: number) => {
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
                            {lesson.isPremium && !isCompleted && (
                              <div className={`absolute top-1 right-1 rounded-full p-1 ${hasValidKey ? 'bg-green-600' : 'bg-black/70'}`}>
                                {hasValidKey ? <LockOpen className="w-3 h-3 text-white" /> : <Lock className="w-3 h-3 text-white" />}
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="text-xs text-gray-500">
                                    Lesson {lesson.id}
                                  </p>
                                  {lesson.isPremium && (
                                    hasValidKey ? <LockOpen className="w-3 h-3 text-green-600" /> : <Lock className="w-3 h-3 text-gray-400" />
                                  )}
                                </div>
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

        <LicenseKeyModal
          open={isLicenseModalOpen}
          onOpenChange={setIsLicenseModalOpen}
          onSuccess={handleLicenseSuccess}
        />
      </>
  );
}
