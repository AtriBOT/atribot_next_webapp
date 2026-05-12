"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLessonById, getAllCourses, updateLesson } from "../../../actions";

export default function EditLessonPage() {
  const router = useRouter();
  const params = useParams();
  const lessonId = parseInt(params.id as string);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    courseId: "",
    order: 1,
    title: "",
    description: "",
    image: "",
    duration: "",
    videoUrl: "",
    isPremium: false,
  });

  useEffect(() => {
    loadData();
  }, [lessonId]);

  const loadData = async () => {
    try {
      const [lesson, coursesData] = await Promise.all([
        getLessonById(lessonId),
        getAllCourses()
      ]);
      
      if (lesson) {
        setCourses(coursesData);
        setFormData({
          courseId: lesson.courseId?.toString() || "",
          order: lesson.order,
          title: lesson.title,
          description: lesson.description,
          image: lesson.image,
          duration: lesson.duration,
          videoUrl: lesson.videoUrl || "",
          isPremium: lesson.isPremium,
        });
      }
    } catch (error) {
      console.error("Error loading lesson:", error);
      alert("Error loading lesson. Please try again.");
      router.push("/admin/learn/lessons");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const lessonData = {
        ...formData,
        courseId: formData.courseId ? parseInt(formData.courseId) : undefined,
        order: parseInt(formData.order.toString()),
      };

      await updateLesson(lessonId, lessonData);
      router.push("/admin/learn/lessons");
    } catch (error) {
      console.error("Error updating lesson:", error);
      alert("Error updating lesson. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading lesson...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/learn/lessons">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Lesson</h1>
            <p className="text-gray-500 mt-1">Update lesson information</p>
          </div>
        </div>
        <Button onClick={handleSubmit} disabled={saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lesson Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="courseId">Course</Label>
                  <select
                    id="courseId"
                    name="courseId"
                    value={formData.courseId}
                    onChange={handleSelectChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Select a course</option>
                    {courses.map((course: any) => (
                      <option key={course.id} value={course.id.toString()}>
                        {course.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="order">Order</Label>
                  <Input
                    id="order"
                    name="order"
                    type="number"
                    value={formData.order}
                    onChange={handleInputChange}
                    placeholder="1"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter lesson title"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Lesson description"
                    rows={6}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Image URL</Label>
                  <Input
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="https://example.com/lesson-image.jpg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration *</Label>
                  <Input
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="10:00"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="videoUrl">Video URL</Label>
                  <Input
                    id="videoUrl"
                    name="videoUrl"
                    value={formData.videoUrl}
                    onChange={handleInputChange}
                    placeholder="https://example.com/video-url"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isPremium"
                    name="isPremium"
                    checked={formData.isPremium}
                    onChange={(e) => handleInputChange({
                      target: { name: "isPremium", value: e.target.checked }
                    } as any)}
                  />
                  <Label htmlFor="isPremium">Premium Content</Label>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-600">
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Course:</p>
                  <p>Select which course this lesson belongs to.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Order:</p>
                  <p>Determines the lesson order within the course.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Premium Content:</p>
                  <p>Check if this lesson requires a license key to access.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Video URL:</p>
                  <p>Enter a valid video URL. Leave empty if no video is available.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
