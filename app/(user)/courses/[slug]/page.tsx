"use client";

import { use, useState, useEffect, Suspense } from "react";
import { getCourseBySlug, Course, Lesson } from "../course";
import { getAllCourses, getLessonsByCourseId } from "../../../(admin)/admin/courses/_actions";
import { getKitByCourseId } from "../../../(admin)/admin/store/actions";
import { Kit } from "@/app/(user)/store/index";
import { notFound, useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PlayCircle, ShoppingCart, Package, Lock, LockOpen } from "lucide-react";
import Link from "next/link";
import { KitPopup } from "@/components/kit-popup";
import { LicenseActivationModal } from "@/components/license-activation-modal";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { CourseDetailSkeleton } from "@/components/courses/course-skeletons";

export default function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<CourseDetailSkeleton />}>
      <CourseContent params={params} />
    </Suspense>
  );
}

function CourseContent({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [course, setCourse] = useState<Course | null>(null);
  const [kit, setKit] = useState<Kit | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasValidKey, setHasValidKey] = useState(false);
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [isDeactivateDialogOpen, setIsDeactivateDialogOpen] = useState(false);
  const [isKitPopupOpen, setIsKitPopupOpen] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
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

  const limitWords = (text: string, wordLimit: number) => {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    if (words.length <= wordLimit) {
      return text;
    }
    return words.slice(0, wordLimit).join(' ') + '...';
  };

  useEffect(() => {
    const loadCourse = async () => {
      try {
        // First try to get all courses and find by slug
        const allCourses = await getAllCourses();
        const courseData = allCourses.find(c => c.slug === resolvedParams.slug);
        
        if (courseData) {
          const lessons = await getLessonsByCourseId(courseData.id);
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
          setCourse(courseWithLessons);
          
          // Try to get the kit associated with this course
          try {
            const kitData = await getKitByCourseId(courseData.id);
            if (kitData) {
              // Transform the kit data to match the Kit interface
              const transformedKit: Kit = {
                id: kitData.id,
                slug: kitData.slug,
                name: kitData.name,
                description: kitData.description,
                images: kitData.images,
                price: kitData.price,
                offerPrice: kitData.offerPrice,
                components: kitData.components?.map((comp: any) => 
                  typeof comp === 'string' ? { name: comp, image: '' } : comp
                ) || null,
                learningOutcomes: kitData.course?.whatYouWillLearn?.map((outcome: string) => ({ title: outcome })) || null,
                testimonials: kitData.testimonials,
                faqs: kitData.faqs,
                course: kitData.course,
                createdAt: kitData.createdAt,
                updatedAt: kitData.updatedAt
              };
              setKit(transformedKit);
            } else {
              setKit(null);
            }
          } catch (kitError) {
            console.log("No kit found for this course:", kitError);
            setKit(null);
          }
        } else {
          // Fallback to mock data if no course found in database
          const mockCourse = getCourseBySlug(resolvedParams.slug);
          setCourse(mockCourse || null);
        }
      } catch (error) {
        console.error("Error loading course:", error);
        // Fallback to mock data
        const mockCourse = getCourseBySlug(resolvedParams.slug);
        setCourse(mockCourse || null);
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [resolvedParams.slug]);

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
      // If they activated a key for a different course, we should probably tell them
      toast.success("License activated for another course!");
    }
  };

  const handleDeactivateLicense = async () => {
    if (!course?.id) return;

    try {
      const res = await fetch('/api/licenses/deactivate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: course.id })
      });

      if (res.ok) {
        setHasValidKey(false);
        localStorage.setItem(`license_course_${course.slug}`, JSON.stringify(false));
        setIsDeactivateDialogOpen(false);
        toast.success("License deactivated successfully.");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to deactivate license.");
      }
    } catch (error) {
      console.error("Error deactivating license:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  if (loading) {
    return <CourseDetailSkeleton />;
  }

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
                <p className="text-gray-600 text-sm leading-relaxed">
                  {showFullDescription ? course.description : limitWords(course.description, 15)}
                </p>
                {course.description && course.description.split(/\s+/).filter(word => word.length > 0).length > 15 && (
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium mt-2"
                  >
                    {showFullDescription ? 'Read Less' : 'Read More'}
                  </button>
                )}
              

                {/* Lesson Count */}
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{course.lessonCount}</span> Lessons
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3 pt-2">
                  <Link href={`/courses/${course.slug}/lesson/${[...course.lessons].sort((a, b) => a.order - b.order)[0]?.id}`} className="block">
                    <Button variant="super" className="w-full">
                     Start Learning
                    </Button>
                  </Link>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Button 
                      variant="red"
                      onClick={() => hasValidKey ? setIsDeactivateDialogOpen(true) : setIsLicenseModalOpen(true)}
                    >
                      <Package className="w-4 h-4 mr-2" /> {hasValidKey ? "Deactivate License" : "I Have a Kit"}
                    </Button>
                    <Button 
                      variant="green"
                      onClick={() => kit ? setIsKitPopupOpen(true) : console.log("No kit available")}
                      disabled={!kit}
                    >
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
              {(() => {
                const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
                return sortedLessons.map((lesson, index) => (
                  <Link
                    key={lesson.id}
                    href={`/courses/${course.slug}/lesson/${lesson.id}`}
                    className="block"
                  >
                    <div className="rounded-lg border p-2 transition-all cursor-pointer hover:shadow-md bg-white border-gray-200 hover:border-blue-300">
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <div className="flex-shrink-0 h-20 rounded-md overflow-hidden bg-gray-100 relative">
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
                                <span className="text-xs font-semibold text-blue-600">Lesson {index + 1}</span>
                                {lesson.isPremium && (
                                  hasValidKey ? <LockOpen className="w-3 h-3 text-green-600" /> : <Lock className="w-3 h-3 text-gray-400" />
                                )}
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
                ));
              })()}
            </div>
          </div>
        </div>
      </div>

      <KitPopup 
        kit={kit}
        open={isKitPopupOpen}
        onOpenChange={setIsKitPopupOpen}
      />

      <LicenseActivationModal 
        open={isLicenseModalOpen}
        onOpenChange={setIsLicenseModalOpen}
        onSuccess={handleLicenseSuccess}
      />

      <AlertDialog open={isDeactivateDialogOpen} onOpenChange={setIsDeactivateDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deactivate License?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove your access to premium content for this course on this account. You can reuse the key to reactivate it later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeactivateLicense} className="bg-red-600 hover:bg-red-700 text-white">
              Deactivate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}