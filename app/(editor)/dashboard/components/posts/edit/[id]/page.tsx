"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
//import { getComponentById, updateComponent, getCategories, getTutorials, getProjects } from "../../_actions";
import { toast } from "sonner";
import Image from "next/image";
import TiptapEditor from "@/components/editor/TiptapEditor";
import { updateComponent } from "../../../_actions";

export default function EditComponentPage() {
  const router = useRouter();
  const params = useParams();
  const id = parseInt(params.id as string);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    featuredImage: "",
    categoryId: "",
    published: false,
    introduction: "",
    mainParts: "",
    pinout: "",
    specifications: "",
    workingPrinciple: "",
    advantageDisadvantage: "",
    applications: "",
    tutorialId: "",
    projectId: "",
  });

 {/* useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [component, cats, tuts, projs] = await Promise.all([
        getComponentById(id),
        getCategories("component"),
        getTutorials(),
        getProjects(),
      ]);

      if (cats.success) setCategories(cats.data || []);
      if (tuts.success) setTutorials(tuts.data || []);
      if (projs.success) setProjects(projs.data || []);

      if (component.success && component.data) {
        const d = component.data;
        setFormData({
          title: d.title,
          slug: d.slug,
          excerpt: d.excerpt || "",
          featuredImage: d.featuredImage || "",
          categoryId: d.categoryId ? d.categoryId.toString() : "",
          published: d.published,
          introduction: d.introduction || "",
          mainParts: d.mainParts || "",
          pinout: d.pinout || "",
          specifications: d.specifications || "",
          workingPrinciple: d.workingPrinciple || "",
          advantageDisadvantage: d.advantageDisadvantage || "",
          applications: d.applications || "",
          tutorialId: d.tutorialId ? d.tutorialId.toString() : "",
          projectId: d.projectId ? d.projectId.toString() : "",
        });
      } else {
        toast.error("Failed to load component");
        router.push("/dashboard/components/posts");
      }
      setLoading(false);
    }
    fetchData();
  }, [id, router]); */}

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const dataToSubmit = {
      ...formData,
      categoryId: formData.categoryId && formData.categoryId !== "none" ? parseInt(formData.categoryId) : null,
      tutorialId: formData.tutorialId && formData.tutorialId !== "none" ? parseInt(formData.tutorialId) : null,
      projectId: formData.projectId && formData.projectId !== "none" ? parseInt(formData.projectId) : null,
    };

    const result = await updateComponent(id, dataToSubmit);

    if (result.success) {
      toast.success("Component post updated successfully");
      router.push("/dashboard/components/posts");
    } else {
      const errorMessage = (result as { error?: string }).error || "Failed to update post";
      toast.error(errorMessage);
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/components/posts">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Edit Component Post</h1>
        </div>
        <Button onClick={handleSubmit} disabled={submitting} className="bg-blue-600 hover:bg-blue-700">
          {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Update Post
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Post Title</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Ultrasonic Sensor HC-SR04"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="ultrasonic-sensor-hc-sr04"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt (Brief summary)</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="A short summary of the component..."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Hardware Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="introduction">Introduction</Label>
                <TiptapEditor
                  content={formData.introduction}
                  onChange={(content) => setFormData({ ...formData, introduction: content })}
                  placeholder="Introduction to the hardware..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mainParts">Main Parts</Label>
                <TiptapEditor
                  content={formData.mainParts}
                  onChange={(content) => setFormData({ ...formData, mainParts: content })}
                  placeholder="Key internal or external parts..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pinout">Pinout Details</Label>
                <TiptapEditor
                  content={formData.pinout}
                  onChange={(content) => setFormData({ ...formData, pinout: content })}
                  placeholder="VCC, GND, TRIG, ECHO..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specifications">Specifications</Label>
                <TiptapEditor
                  content={formData.specifications}
                  onChange={(content) => setFormData({ ...formData, specifications: content })}
                  placeholder="Voltage, Current, Range, etc..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="workingPrinciple">Working Principle</Label>
                <TiptapEditor
                  content={formData.workingPrinciple}
                  onChange={(content) => setFormData({ ...formData, workingPrinciple: content })}
                  placeholder="How does it work?"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="advantageDisadvantage">Advantages & Disadvantages</Label>
                <TiptapEditor
                  content={formData.advantageDisadvantage}
                  onChange={(content) => setFormData({ ...formData, advantageDisadvantage: content })}
                  placeholder="Pros and Cons..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="applications">Applications</Label>
                <TiptapEditor
                  content={formData.applications}
                  onChange={(content) => setFormData({ ...formData, applications: content })}
                  placeholder="Where is it used?"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Featured Image URL</Label>
                <div className="flex flex-col gap-3">
                  <div className="relative aspect-video rounded-lg border bg-gray-50 overflow-hidden">
                    {formData.featuredImage ? (
                      <Image
                        src={formData.featuredImage}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <ImageIcon className="h-10 w-10 text-gray-300" />
                      </div>
                    )}
                  </div>
                  <Input
                    value={formData.featuredImage}
                    onChange={(e) => setFormData({ ...formData, featuredImage: e.target.value })}
                    placeholder="Paste image URL here"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="categoryId">Category</Label>
                <Select
                  value={formData.categoryId || "none"}
                  onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="published">Status</Label>
                <Select
                  value={formData.published ? "true" : "false"}
                  onValueChange={(value) => setFormData({ ...formData, published: value === "true" })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="false">Draft</SelectItem>
                    <SelectItem value="true">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Related Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tutorialId">Related Tutorial</Label>
                <Select
                  value={formData.tutorialId || "none"}
                  onValueChange={(value) => setFormData({ ...formData, tutorialId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select tutorial" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {tutorials.map((tut) => (
                      <SelectItem key={tut.id} value={tut.id.toString()}>
                        {tut.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectId">Related Project</Label>
                <Select
                  value={formData.projectId || "none"}
                  onValueChange={(value) => setFormData({ ...formData, projectId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    {projects.map((proj) => (
                      <SelectItem key={proj.id} value={proj.id.toString()}>
                        {proj.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
