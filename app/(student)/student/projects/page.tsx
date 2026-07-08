"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Eye,
  Calendar,
  BookOpen,
  User,
  Plus,
  Upload,
  X,
  Loader2,
} from "lucide-react";
import { uploadImage } from "@/lib/imagekit-client";
import { toast } from "sonner";

interface ProjectSubmission {
  id: number;
  projectTitle: string;
  courseId: number;
  courseName: string;
  images: string[];
  status: string;
  teacherFeedback: string | null;
  createdAt: string;
}

interface Course {
  id: number;
  name: string;
  slug?: string;
}

export default function Projects() {
  const [submissions, setSubmissions] = useState<ProjectSubmission[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState({
    projectTitle: "",
    courseId: "",
    images: [] as string[],
  });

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    if (formData.images.length + files.length > 3) {
      toast.error("You can upload up to 3 images");
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("Uploading images...");

    try {
      const newImages = [...formData.images];
      for (const file of files) {
        const url = await uploadImage(file);
        newImages.push(url);
      }
      setFormData((prev) => ({ ...prev, images: newImages }));
      toast.success("Images uploaded successfully!", { id: toastId });
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error("Failed to upload images", { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.projectTitle || !formData.courseId || formData.images.length === 0) {
      toast.error("Please fill in all fields and upload at least one image");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Submitting project...");

    try {
      const res = await fetch("/api/project-submissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectTitle: formData.projectTitle,
          courseId: parseInt(formData.courseId),
          images: formData.images,
        }),
      });

      if (res.ok) {
        toast.success("Project submitted successfully!", { id: toastId });
        setIsModalOpen(false);
        // Reset form
        setFormData({ projectTitle: "", courseId: "", images: [] });
        // Refresh data
        const submissionsRes = await fetch("/api/project-submissions");
        if (submissionsRes.ok) {
          const data = await submissionsRes.json();
          setSubmissions(data);
        }
      } else {
        const error = await res.json();
        toast.error(error.error || "Failed to submit project", { id: toastId });
      }
    } catch (error) {
      console.error("Error submitting project:", error);
      toast.error("Failed to submit project", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [submissionsRes, coursesRes] = await Promise.all([
          fetch("/api/project-submissions"),
          fetch("/api/user-active-courses"),
        ]);

        if (submissionsRes.ok) {
          const data = await submissionsRes.json();
          setSubmissions(data);
        }

        if (coursesRes.ok) {
          const courseData = await coursesRes.json();
          const uniqueCourses = courseData
            .map((item: any) => ({ id: item.courseId, name: item.course.name }))
            .filter(
              (course: Course, index: number, self: Course[]) =>
                index === self.findIndex((c) => c.id === course.id)
            );
          setCourses(uniqueCourses);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Projects</h1>
          <p className="text-gray-600">View and manage your project submissions</p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Submit New Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Submit New Project</DialogTitle>
              <DialogDescription>
                Fill in the details and upload images to submit your project
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projectTitle">Project Title</Label>
                <Input
                  id="projectTitle"
                  value={formData.projectTitle}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      projectTitle: e.target.value,
                    }))
                  }
                  placeholder="Enter your project title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="course">Select Course</Label>
                <Select
                  value={formData.courseId}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, courseId: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id.toString()}>
                        {course.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Project Images (Up to 3)</Label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {formData.images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image}
                        alt={`Project image ${index + 1}`}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {formData.images.length < 3 && (
                    <label className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                      <Upload className="w-6 h-6 text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500">Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        disabled={isUploading}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting || isUploading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={isSubmitting || isUploading}
                >
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Submit Project
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : submissions.length > 0 ? (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <Card
              key={submission.id}
              className="rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4">
                    <div className="flex gap-2">
                      {submission.images.slice(0, 3).map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${submission.projectTitle} ${index + 1}`}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="md:w-3/4 flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {submission.projectTitle}
                        </h3>
                        <p className="text-gray-600 flex items-center gap-2">
                          <BookOpen size={16} />
                          {submission.courseName}
                        </p>
                      </div>
                      <Badge className={`${getStatusBadgeClass(submission.status)}`}>
                        {getStatusText(submission.status)}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500 text-sm flex items-center gap-2">
                          <Calendar size={14} />
                          Submission Date
                        </p>
                        <p className="font-medium">{formatDate(submission.createdAt)}</p>
                      </div>
                    </div>
                    {submission.teacherFeedback && (
                      <div>
                        <p className="text-gray-500 text-sm flex items-center gap-2">
                          <User size={14} />
                          Teacher Feedback
                        </p>
                        <p className="font-medium mt-1">{submission.teacherFeedback}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
          <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">No projects submitted yet</h2>
          <p className="text-gray-600 max-w-md">
            Start your first project and submit it to get feedback from our teachers!
          </p>
        </div>
      )}
    </div>
  );
}
