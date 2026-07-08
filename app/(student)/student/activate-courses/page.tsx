"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { LicenseActivationModal } from "@/components/license-activation-modal";
import { Button } from "@/components/ui/button";
import { Key } from "lucide-react";
import CourseCard from "../../components/course-card";

export default function ActivateCourses() {
  const { userId, isLoaded: isAuthLoaded } = useAuth();
  const [activeCourses, setActiveCourses] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch active courses
  useEffect(() => {
    if (!isAuthLoaded) return;

    const fetchData = async () => {
      if (!userId) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/user-active-courses");
        if (res.ok) {
          const data = await res.json();
          // Transform data to match CourseCard interface
          const courses = data.map((item: any) => ({
            id: item.courseId,
            name: item.course.name,
            thumbnail: item.course.image,
            slug: item.course.slug,
            description: item.course.description,
            level: 1,
            progress: 0,
            lessons: []
          }));
          setActiveCourses(courses);
        }
      } catch (error) {
        console.error("Error fetching active courses:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [userId, isAuthLoaded]);

  const handleSuccess = () => {
    // Refresh the page to get new active course
    window.location.reload();
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Active Courses</h1>
          <p className="text-gray-600">Continue your learning journey!</p>
        </div>
        {userId && (
          <Button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
            <Key className="mr-2 h-4 w-4" />
            Activate New Kit
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : activeCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 space-y-6">
          <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
            <Key className="h-12 w-12 text-blue-600" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800">No active courses yet!</h2>
            <p className="text-gray-500">Please add a kit license to get started.</p>
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-lg py-6 px-8"
          >
            <Key className="mr-2 h-5 w-5" />
            Activate Your Kit
          </Button>
        </div>
      )}

      <LicenseActivationModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
