"use client";

import { use, useState, useEffect } from "react";
import { getCourseBySlug, Course, Lesson } from "../../../course";
import { getAllCourses, getLessonsByCourseId, getLessonById } from "../../../../../(admin)/admin/courses/_actions";
import { getSimulationByLessonId } from "../../../../../(admin)/admin/simulations/_actions";
import { notFound, useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Play, CheckCircle2, ChevronLeft, ChevronRight, Lock, LockOpen, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { LicenseActivationModal } from "@/components/license-activation-modal";
import { SimulationModal } from "@/components/simulation-modal";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";

import { LessonDetailSkeleton } from "@/components/courses/course-skeletons";
import { Suspense } from "react";

export default function LessonPage({ 
  params 
}: { 
  params: Promise<{ slug: string; lessonId: string }> 
}) {
  return (
    <Suspense fallback={<LessonDetailSkeleton />}>
      <LessonContent params={params} />
    </Suspense>
  );
}

function LessonContent({ 
  params 
}: { 
  params: Promise<{ slug: string; lessonId: string }> 
}) {
  const resolvedParams = use(params);
  const [course, setCourse] = useState<Course | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasValidKey, setHasValidKey] = useState(false);
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [isSimulationModalOpen, setIsSimulationModalOpen] = useState(false);
  const [simulation, setSimulation] = useState<any>(null);
  const { isLoaded, userId } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Initialize from localStorage when course slug is available AND user is logged in
  useEffect(() => {
    if (resolvedParams?.slug && userId) {
      const cached = localStorage.getItem(`license_course_${resolvedParams.slug}`);
      if (cached) {
        setHasValidKey(JSON.parse(cached));
      }
    } else {
      // If no user, reset to false
      setHasValidKey(false);
    }
  }, [resolvedParams?.slug, userId]);

  useEffect(() => {
    if (searchParams.get('activate') === 'true') {
      setIsLicenseModalOpen(true);
      // Clean up the URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    const loadData = async () => {
      try {
        // First try to get course from database
        const allCourses = await getAllCourses();
        const courseData = allCourses.find((c: any) => c.slug === resolvedParams.slug);
        
        if (courseData) {
          const lessons = await getLessonsByCourseId(courseData.id);
          const currentLessonData = await getLessonById(parseInt(resolvedParams.lessonId));
          
          if (currentLessonData && currentLessonData.courseId === courseData.id) {
            const courseWithLessons: Course = {
              id: courseData.id.toString(),
              slug: courseData.slug,
              title: courseData.name,
              description: courseData.description,
              image: courseData.image || "https://ik.imagekit.io/Atribot/what%20is%20robotics.png",
              lessonCount: lessons.length,
              lessons: lessons.map((lesson: any) => ({
                id: lesson.id,
                order: lesson.order,
                title: lesson.title,
                description: lesson.description,
                image: lesson.image,
                duration: lesson.duration,
                videoUrl: lesson.videoUrl,
                isPremium: lesson.isPremium
              }))
            };
            
            const lessonWithCorrectData: Lesson = {
              id: currentLessonData.id,
              order: currentLessonData.order,
              title: currentLessonData.title,
              description: currentLessonData.description,
              image: currentLessonData.image,
              duration: currentLessonData.duration,
              videoUrl: currentLessonData.videoUrl || undefined,
              isPremium: currentLessonData.isPremium
            };
            
            setCourse(courseWithLessons);
            setCurrentLesson(lessonWithCorrectData);

            // Fetch simulation for this lesson
            const simulationResult = await getSimulationByLessonId(currentLessonData.id);
            if (simulationResult.success && simulationResult.data) {
              setSimulation(simulationResult.data);
            }
          } else {
            // Fallback to mock data
            const mockCourse = getCourseBySlug(resolvedParams.slug);
            if (mockCourse) {
              const mockLesson = mockCourse.lessons.find(l => l.id === parseInt(resolvedParams.lessonId));
              if (mockLesson) {
                setCourse(mockCourse);
                setCurrentLesson(mockLesson);
              }
            }
          }
        } else {
          // Fallback to mock data
          const mockCourse = getCourseBySlug(resolvedParams.slug);
          if (mockCourse) {
            const mockLesson = mockCourse.lessons.find(l => l.id === parseInt(resolvedParams.lessonId));
            if (mockLesson) {
              setCourse(mockCourse);
              setCurrentLesson(mockLesson);
            }
          }
        }
      } catch (error) {
        console.error("Error loading lesson:", error);
        // Fallback to mock data
        const mockCourse = getCourseBySlug(resolvedParams.slug);
        if (mockCourse) {
          const mockLesson = mockCourse.lessons.find(l => l.id === parseInt(resolvedParams.lessonId));
          if (mockLesson) {
            setCourse(mockCourse);
            setCurrentLesson(mockLesson);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [resolvedParams.slug, resolvedParams.lessonId]);

  useEffect(() => {
    const checkAccess = async () => {
      if (course?.id && userId) {
        try {
          const res = await fetch(`/api/licenses/check?courseId=${course.id}`);
          const data = await res.json();
          setHasValidKey(data.hasAccess);
          // Save to localStorage
          localStorage.setItem(`license_course_${course.slug}`, JSON.stringify(data.hasAccess));
        } catch (error) {
          console.error("Error checking access:", error);
        }
      }
    };
    if (isLoaded && course?.id) {
      checkAccess();
    }
  }, [course?.id, course?.slug, userId, isLoaded]);

  const handleLicenseSuccess = (activatedCourseId: number) => {
    if (course?.id && activatedCourseId === parseInt(course.id)) {
      setHasValidKey(true);
      localStorage.setItem(`license_course_${course.slug}`, JSON.stringify(true));
    } else {
      toast.success("License activated for another course!");
    }
  };

  if (loading) {
    return <LessonDetailSkeleton />;
  }

  if (!course || !currentLesson) {
    notFound();
  }

  const currentLessonIndex = course.lessons.findIndex(
    (lesson: Lesson) => lesson.id === currentLesson!.id
  );

  const previousLesson = course.lessons[currentLessonIndex - 1];
  const nextLesson = course.lessons[currentLessonIndex + 1];

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-0 py-0 md:px-6 md:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 ">
            {/* Main Content - Video Player */}
            <div className="lg:col-span-2">
            <div className="mx-auto relative sticky top-16 lg:top-20 space-y-6 p-0 m-0 ">
                {/* Video Player */}
                  <div className="aspect-video bg-gray-900 flex items-center justify-center mb-2">
                  {currentLesson.isPremium && !hasValidKey ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/95 z-10">
                      <Lock className="w-16 h-16 text-gray-400 mb-4" />
                      <h3 className="text-white text-xl font-semibold mb-2">Premium Content</h3>
                      <p className="text-gray-400 text-center mb-6 px-8">
                        This video requires a valid license key to access. Enter your kit's license key to unlock all lessons.
                      </p>
                      <Button
                        onClick={() => setIsLicenseModalOpen(true)}
                        variant="blue"
                      >
                        Enter License Key
                      </Button>
                    </div>
                  ) : currentLesson.videoUrl ? (
                    <iframe
                      src={`${currentLesson.videoUrl}?autoplay=true&accent-color=%232b7fff`}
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
                <div className="flex justify-between items-center py-2 m-0">
                  <div> 
                     <h1 className="text-2xl font-bold text-gray-900 p-0 mb-2">{currentLesson.title}</h1>
                  </div>
                     <div>
                      {simulation && (
                        <Button 
                          variant="purple" 
                          onClick={() => setIsSimulationModalOpen(true)}
                        >
                           <Gamepad2 className="mr-2 h-6 w-6" />
                           Try Simulation
                        </Button>
                      )}
                     </div>
                </div>
              <p className="text-gray-600">{currentLesson.description}</p>
            </div>
            </div>

            {/* Sidebar - Playlist */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Link href={`/courses/${course.slug}`}>
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                  
                </Link>
                <h1 className="text-xl font-bold text-gray-900">{course.title}</h1>
              </div>
              {/* Lesson List */}
              <div>
                  {(() => {
                    const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
                    return sortedLessons.map((lesson: Lesson, index: number) => {
                      const isCurrentLesson = lesson.id === currentLesson!.id;
                      const isCompleted = index < currentLessonIndex;

                      return (
                        <Link
                          key={lesson.id}
                          href={`/courses/${course.slug}/lesson/${lesson.id}`}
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
                                  <CheckCircle2 className="w-5 h-5 text-white" />
                                </div>
                              )}
                            
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <p className="text-xs text-gray-500">
                                      Lesson {index + 1}
                                    </p>
                                    {lesson.isPremium && (
                                      hasValidKey ? <LockOpen className="w-3 h-3 text-blue-600" /> : <Lock className="w-3 h-3 text-gray-400" />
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
                    });
                  })()}
                </div>
              </div>
            </div>
          </div>
      </div>

      <LicenseActivationModal
        open={isLicenseModalOpen}
        onOpenChange={setIsLicenseModalOpen}
        onSuccess={handleLicenseSuccess}
      />

      <SimulationModal
        open={isSimulationModalOpen}
        onOpenChange={setIsSimulationModalOpen}
        simulation={simulation}
      />
    </>
  );
}
