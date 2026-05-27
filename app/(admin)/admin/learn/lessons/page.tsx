"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, Search, Edit, Trash2, Eye, GripVertical, Play, MoreHorizontal, Filter } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { getAllLessons, getAllCourses, updateLesson, updateLessonsOrder } from "../actions";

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
  const [selectedCourse, setSelectedCourse] = useState<string>("");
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

  const filteredLessons = lessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = !selectedCourse || lesson.courseId.toString() === selectedCourse;
    return matchesSearch && matchesCourse;
  });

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
    if (!draggedLesson || draggedLesson.id === targetLesson.id || searchTerm) return;

    try {
      // Get all lessons in the current view (should be sorted by order)
      const currentItems = [...filteredLessons].sort((a, b) => a.order - b.order);
      
      const draggedIdx = currentItems.findIndex(l => l.id === draggedLesson.id);
      const targetIdx = currentItems.findIndex(l => l.id === targetLesson.id);
      
      if (draggedIdx === -1 || targetIdx === -1) return;
      
      // Reorder the array
      const newItems = [...currentItems];
      const [removed] = newItems.splice(draggedIdx, 1);
      newItems.splice(targetIdx, 0, removed);
      
      // Calculate updates
      const updates: { id: number, order: number }[] = [];
      const updatedLessons = [...lessons];

      newItems.forEach((item, index) => {
        const newOrder = index + 1;
        if (item.order !== newOrder) {
          updates.push({ id: item.id, order: newOrder });
          
          // Update in local state for optimistic UI
          const lessonIdx = updatedLessons.findIndex(l => l.id === item.id);
          if (lessonIdx !== -1) {
            updatedLessons[lessonIdx] = { ...updatedLessons[lessonIdx], order: newOrder };
          }
        }
      });
      
      if (updates.length > 0) {
        setLessons(updatedLessons);
        await updateLessonsOrder(updates);
      }
    } catch (error) {
      console.error("Error updating lesson order:", error);
      loadData();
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
        <div className="flex flex-col gap-2 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search lessons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Courses</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id.toString()}>
                    {course.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {searchTerm && (
            <p className="text-xs text-amber-600">Drag-and-drop ordering is disabled while searching.</p>
          )}
        </div>

        {/* Lessons Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Video</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLessons.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    No lessons found
                  </TableCell>
                </TableRow>
              ) : (
                filteredLessons
                  .sort((a, b) => a.order - b.order)
                  .map((lesson) => (
                    <TableRow 
                      key={lesson.id}
                      className={`${
                        draggedLesson?.id === lesson.id ? 'opacity-50' : ''
                      } ${searchTerm ? 'cursor-not-allowed' : ''}`}
                      draggable={!searchTerm}
                      onDragStart={() => handleDragStart(lesson)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, lesson)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                          {lesson.order}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{lesson.title}</div>
                          <div className="text-sm text-gray-500 line-clamp-1">{lesson.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {courses.find(c => c.id === lesson.courseId)?.name || `ID ${lesson.courseId}`}
                      </TableCell>
                      <TableCell>{lesson.duration}</TableCell>
                      <TableCell>
                        <Badge variant={lesson.isPremium ? "destructive" : "secondary"}>
                          {lesson.isPremium ? "Premium" : "Free"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {lesson.videoUrl ? (
                          <Badge variant="outline" className="text-xs">
                            <Play className="h-3 w-3 mr-1" />
                            Has Video
                          </Badge>
                        ) : (
                          <span className="text-gray-400 text-sm">No Video</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/learn/lessons/${lesson.id}/edit`}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDelete(lesson.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </Suspense>
  );
}
