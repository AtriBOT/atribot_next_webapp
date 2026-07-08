"use client";

import { useState, useEffect } from "react";
import { useAuth, useUser } from "@clerk/nextjs";
import CourseCard from "../components/course-card";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Award, Calendar, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Course {
  id: number;
  name: string;
  thumbnail?: string;
  slug: string;
  description: string;
  level: number;
  progress: number;
  lessons: any[];
}

interface ProjectSubmission {
  id: number;
  projectTitle: string;
  courseName: string;
  images: string[];
  status: string;
  createdAt: string;
}

interface Badge {
  id: number;
  name: string;
  description: string;
  image?: string;
  earned: boolean;
  userBadge?: { earnedAt: string } | null;
}

export default function Dashboard() {
  const { user, isLoaded: isUserLoaded } = useUser();
  const { isLoaded: isAuthLoaded } = useAuth();
  
  const [activeCourses, setActiveCourses] = useState<Course[]>([]);
  const [submissions, setSubmissions] = useState<ProjectSubmission[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthLoaded || !isUserLoaded) return;

    const fetchData = async () => {
      try {
        const [coursesRes, submissionsRes, badgesRes] = await Promise.all([
          fetch("/api/user-active-courses"),
          fetch("/api/project-submissions"),
          fetch("/api/user-badges"),
        ]);

        if (coursesRes.ok) {
          const data = await coursesRes.json();
          const courses = data.map((item: any) => ({
            id: item.courseId,
            name: item.course.name,
            thumbnail: item.course.image,
            slug: item.course.slug,
            description: item.course.description,
            level: 1,
            progress: 0,
            lessons: [],
          }));
          setActiveCourses(courses);
        }

        if (submissionsRes.ok) {
          const data = await submissionsRes.json();
          setSubmissions(data);
        }

        if (badgesRes.ok) {
          const data = await badgesRes.json();
          const earnedBadges = data.filter((badge: Badge) => badge.earned).slice(0, 3);
          setBadges(earnedBadges);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [isAuthLoaded, isUserLoaded]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "needsChanges":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "pending":
        return "Pending Review";
      case "needsChanges":
        return "Needs Changes";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Hi, {user?.firstName || "Student"} 👋
        </h1>
        <p className="text-gray-600">Ready to continue learning today?</p>
      </div>

      {/* Active Courses Section */}
      {activeCourses.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Active Courses</h2>
            <Link href="/student/activate-courses">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}

      {/* Recent Projects Section */}
      {submissions.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Projects</h2>
            <Link href="/student/projects">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {submissions.slice(0, 2).map((submission) => (
              <Card key={submission.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {submission.images.length > 0 ? (
                      <img
                        src={submission.images[0]}
                        alt={submission.projectTitle}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-8 w-8 text-blue-600" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{submission.projectTitle}</h3>
                      <p className="text-sm text-gray-600 mt-1">{submission.courseName}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className={getStatusBadgeClass(submission.status)}>
                          {getStatusText(submission.status)}
                        </Badge>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(submission.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Recent Badges Section */}
      {badges.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Badges</h2>
            <Link href="/student/achievements">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {badges.map((badge) => (
              <div key={badge.id}>
                <Card className="border-2 border-blue-500 shadow-blue-200 overflow-hidden">
                  <CardContent className="p-6 flex flex-col items-center space-y-3">
                    {badge.image ? (
                      <img
                        src={badge.image}
                        alt={badge.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                        <Award className="h-8 w-8 text-blue-600" />
                      </div>
                    )}
                    <h3 className="font-bold text-gray-800 text-center">{badge.name}</h3>
                    {badge.userBadge?.earnedAt && (
                      <p className="text-xs text-green-600">
                        Earned {new Date(badge.userBadge.earnedAt).toLocaleDateString()}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Empty State Prompts */}
      {activeCourses.length === 0 && submissions.length === 0 && badges.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 space-y-6">
          <div className="w-32 h-32 rounded-full bg-blue-50 flex items-center justify-center">
            <BookOpen className="h-16 w-16 text-blue-600" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-gray-800">Welcome!</h2>
            <p className="text-gray-600">
              Start your learning journey by activating a course and submitting your first project!
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/student/activate-courses">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="mr-2 h-4 w-4" />
                Activate Course
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}