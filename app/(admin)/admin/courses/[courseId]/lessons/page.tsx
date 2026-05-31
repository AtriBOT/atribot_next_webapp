"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  MoreHorizontal,
  ArrowLeft,
  Video,
  Lock,
  Unlock,
  GripVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Badge } from "@/components/ui/badge";
import { getLessons, deleteLesson, getCourseById, updateLessonsOrder } from "../../_actions";
import { toast } from "sonner";

interface LessonsPageProps {
  params: Promise<{
    courseId: string;
  }>;
}

export default function LessonsPage({ params }: LessonsPageProps) {
  const { courseId } = use(params);
  const [lessons, setLessons] = useState<any[]>([]);
  const [course, setCourse] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [lessonToDelete, setLessonToDelete] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [draggedLesson, setDraggedLesson] = useState<any>(null);
  const [reordering, setReordering] = useState(false);

  useEffect(() => {
    fetchData();
  }, [courseId]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const id = parseInt(courseId);
      const [lessonsData, courseData] = await Promise.all([
        getLessons(id),
        getCourseById(id)
      ]);
      setLessons(lessonsData);
      setCourse(courseData);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setIsLoading(false);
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

    setReordering(true);
    try {
      const newLessons = [...lessons];
      const draggedIndex = newLessons.findIndex(l => l.id === draggedLesson.id);
      const targetIndex = newLessons.findIndex(l => l.id === targetLesson.id);
      
      if (draggedIndex !== -1 && targetIndex !== -1) {
        // Remove dragged item
        const [movedItem] = newLessons.splice(draggedIndex, 1);
        // Insert at target position
        newLessons.splice(targetIndex, 0, movedItem);
        
        // Prepare updates
        const updates = newLessons.map((lesson, index) => ({
          id: lesson.id,
          order: index
        }));
        
        // Optimistic update
        setLessons(newLessons.map((l, i) => ({ ...l, order: i })));
        
        // Update DB
        await updateLessonsOrder(parseInt(courseId), updates);
        
        toast.success("Order updated");
      }
    } catch (error) {
      console.error("Error updating lesson order:", error);
      toast.error("Failed to update order");
      fetchData();
    } finally {
      setDraggedLesson(null);
      setReordering(false);
    }
  };

  const filteredLessons = lessons.filter(lesson =>
    lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lesson.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setLessonToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!lessonToDelete) return;
    
    try {
      await deleteLesson(lessonToDelete, parseInt(courseId));
      toast.success("Lesson deleted successfully");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete lesson");
    } finally {
      setDeleteDialogOpen(false);
      setLessonToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/courses">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {course ? `${course.name} - Lessons` : "Lessons"}
            </h1>
            <p className="text-gray-500 mt-1">Manage lessons for this course</p>
          </div>
        </div>
        <Link href={`/admin/courses/${courseId}/lessons/create`}>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Lesson
          </Button>
        </Link>
      </div>

      {/* Lessons Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle>All Lessons</CardTitle>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search lessons..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Order</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Premium</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      Loading lessons...
                    </TableCell>
                  </TableRow>
                ) : filteredLessons.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      No lessons found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLessons.map((lesson) => (
                    <TableRow 
                      key={lesson.id}
                      className={`${
                        draggedLesson?.id === lesson.id ? 'opacity-50' : ''
                      } ${
                        reordering ? 'cursor-wait' : 'cursor-move'
                      }`}
                      draggable={!reordering}
                      onDragStart={() => handleDragStart(lesson)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, lesson)}
                    >
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {reordering ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></div>
                          ) : (
                            <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                          )}
                          {lesson.order}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{lesson.title}</TableCell>
                      <TableCell>{lesson.duration}</TableCell>
                      <TableCell>
                        <Badge variant={lesson.isPremium ? "destructive" : "secondary"}>
                          {lesson.isPremium ? (
                            <div className="flex items-center gap-1">
                              <Lock className="h-3 w-3" />
                              Premium
                            </div>
                          ) : (
                            <div className="flex items-center gap-1">
                              <Unlock className="h-3 w-3" />
                              Free
                            </div>
                          )}
                        </Badge>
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
                            <DropdownMenuItem asChild>
                              <Link 
                                href={`/admin/courses/${courseId}/lessons/${lesson.id}/edit`} 
                                className="flex items-center"
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Lesson
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-red-600 focus:text-red-600"
                              onClick={() => handleDelete(lesson.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Lesson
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
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the lesson.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
