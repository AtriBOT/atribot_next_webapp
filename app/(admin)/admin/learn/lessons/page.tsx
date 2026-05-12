"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, Search, Edit, Trash2, Eye, GripVertical, Play } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllLessons, getAllCourses, updateLesson } from "../actions";

export default function LessonsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LessonsPageContent />
    </Suspense>
  );
}

function LessonsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [lessons, setLessons] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [draggedLesson, setDraggedLesson] = useState<any>(null);

  const courseId = searchParams.get('course');

  useEffect(() => {
    loadData();
  }, [courseId]);

  const loadData = async () => {
    try {
      const [lessonsData, coursesData] = await Promise.all([
        getAllLessons(),
        getAllCourses()
      ]);
      
      let filteredLessons = lessonsData;
      if (courseId) {
        filteredLessons = lessonsData.filter(lesson => lesson.courseId.toString() === courseId);
      }
      
      setLessons(filteredLessons);
      setCourses(coursesData);
    } catch (error) {
      console.error("Error loading lessons:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLessons = lessons.filter(lesson =>
    lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lesson.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this lesson?")) {
      try {
        // This would need a deleteLesson function in actions
        console.log("Delete lesson:", id);
        // await deleteLesson(id);
        // setLessons(lessons.filter(l => l.id !== id));
      } catch (error) {
        console.error("Error deleting lesson:", error);
      }
    }
  };

  const handleDragStart = (lesson: any) => {
    setDraggedLesson(lesson);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetLesson: any) => {
    e.preventDefault();
    if (!draggedLesson || draggedLesson.id === targetLesson.id) return;

    try {
      // Swap orders
      const newLessons = [...lessons];
      const draggedIndex = newLessons.findIndex(l => l.id === draggedLesson.id);
      const targetIndex = newLessons.findIndex(l => l.id === targetLesson.id);
      
      if (draggedIndex !== -1 && targetIndex !== -1) {
        // Swap order values
        const tempOrder = newLessons[draggedIndex].order;
        newLessons[draggedIndex].order = newLessons[targetIndex].order;
        newLessons[targetIndex].order = tempOrder;
        
        // Update both lessons in database
        await Promise.all([
          updateLesson(draggedLesson.id, { order: newLessons[draggedIndex].order }),
          updateLesson(targetLesson.id, { order: newLessons[targetIndex].order })
        ]);
        
        setLessons(newLessons);
      }
    } catch (error) {
      console.error("Error updating lesson order:", error);
    } finally {
      setDraggedLesson(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading lessons...</div>
      </div>
    );
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Lessons</h1>
            <p className="text-gray-500 mt-1">Manage all video lessons</p>
          </div>
          <div className="flex gap-3">
            <Link href="/admin/learn/lessons/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Lesson
              </Button>
            </Link>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search lessons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons
            .sort((a, b) => a.order - b.order)
            .map((lesson) => (
              <div 
                key={lesson.id} 
                className={`flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-all ${
                  draggedLesson?.id === lesson.id ? 'opacity-50' : ''
                }`}
                draggable
                onDragStart={() => handleDragStart(lesson)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, lesson)}
              >
                <div className="flex items-center gap-3 mr-4">
                  <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                  <div className="w-20 h-14 rounded overflow-hidden bg-gray-100 relative">
                    {lesson.image ? (
                      <img
                        src={lesson.image}
                        alt={lesson.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Play className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                    <Badge variant={lesson.isPremium ? "destructive" : "secondary"}>
                      {lesson.isPremium ? "Premium" : "Free"}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{lesson.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>
                      Course: {courses.find(c => c.id === lesson.courseId)?.name || `ID ${lesson.courseId}`}
                    </span>
                    <span>Order: {lesson.order}</span>
                    <span>Duration: {lesson.duration}</span>
                    {lesson.videoUrl && (
                      <Badge variant="outline" className="text-xs">
                        <Play className="h-3 w-3 mr-1" />
                        Has Video
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/learn/lessons/${lesson.id}/edit`}>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(lesson.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </Suspense>
  );
}
