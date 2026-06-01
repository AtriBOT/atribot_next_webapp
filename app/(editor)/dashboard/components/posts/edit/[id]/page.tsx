"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon, Upload } from "lucide-react";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { getComponentById, updateComponent, getCategories, getTutorials, getProjects } from "../../../_actions";
import { toast } from "sonner";
import Image from "next/image";
import TiptapEditor from "@/components/editor/TiptapEditor";
import { uploadImage } from "@/lib/imagekit-client";

export default function EditComponentPage() {
  const router = useRouter();
  const params = useParams();
  const id = parseInt(params.id as string);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [categories, setCategories] = useState<any[]>([]);
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    featuredImage: "",
    categoryId: "",
    published: false,
    content: "",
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

  useEffect(() => {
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
          content: d.content || "",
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
  }, [id, router]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setUploadProgress(0);
      const url = await uploadImage(file, ({ progress }) => {
        setUploadProgress(progress);
      });
      setFormData({ ...formData, featuredImage: url });
      toast.success("Image uploaded successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.slug) {
      toast.error("Title and Slug are required");
      return;
    }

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

  const tabs = [
    { id: "basic", title: "Basic Information" },
    { id: "intro", title: "Introduction" },
    { id: "parts", title: "Main Parts" },
    { id: "pinouts", title: "Pinouts" },
    { id: "specs", title: "Specifications" },
    { id: "principle", title: "Working Principle" },
    { id: "advantages", title: "Advantages & Disadvantages" },
    { id: "apps", title: "Applications" },
    { id: "related", title: "Related Content" },
  ];

  const currentTabIndex = tabs.findIndex(t => t.id === activeTab);
  const nextTab = () => {
    const nextIndex = Math.min(currentTabIndex + 1, tabs.length - 1);
    setActiveTab(tabs[nextIndex].id);
  };
  const prevTab = () => {
    const prevIndex = Math.max(currentTabIndex - 1, 0);
    setActiveTab(tabs[prevIndex].id);
  };

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/components/posts">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h5 className="text-lg font-bold text-gray-900">Edit Component Post</h5>
            <p className="text-sm text-gray-500">{tabs.find(t => t.id === activeTab)?.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleSubmit} disabled={submitting} className="bg-blue-600 hover:bg-blue-700">
            {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Update Post
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto overflow-y-hidden bg-transparent border-b rounded-none h-auto p-0 mb-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none bg-transparent px-4 py-2"
            >
              {tab.title}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6">
          <TabsContent value="basic">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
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
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Featured Image</Label>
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
                          {uploading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
                              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                              <span className="mt-2 text-sm font-bold text-blue-600">{uploadProgress}%</span>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Input
                            value={formData.featuredImage}
                            onChange={(e) => setFormData({ ...formData, featuredImage: e.target.value })}
                            placeholder="Image URL or upload"
                          />
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileUpload}
                            accept="image/*"
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="flex-shrink-0 h-10 w-10"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                          >
                            <Upload className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-[10px] text-gray-500 font-medium italic">
                          Paste a direct image URL or click the upload icon to select a file
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt (Brief summary)</Label>
                  <Textarea
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="A short summary of the component..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="intro">
            <Card>
              <CardHeader>
                <CardTitle>Introduction</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.introduction}
                  onChange={(content) => setFormData({ ...formData, introduction: content })}
                  placeholder="Introduction to the hardware..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="parts">
            <Card>
              <CardHeader>
                <CardTitle>Main Parts</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.mainParts}
                  onChange={(content) => setFormData({ ...formData, mainParts: content })}
                  placeholder="Key internal or external parts..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pinouts">
            <Card>
              <CardHeader>
                <CardTitle>Pinout Details</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.pinout}
                  onChange={(content) => setFormData({ ...formData, pinout: content })}
                  placeholder="VCC, GND, TRIG, ECHO..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specs">
            <Card>
              <CardHeader>
                <CardTitle>Technical Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.specifications}
                  onChange={(content) => setFormData({ ...formData, specifications: content })}
                  placeholder="Voltage, Current, Range, etc..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="principle">
            <Card>
              <CardHeader>
                <CardTitle>Working Principle</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.workingPrinciple}
                  onChange={(content) => setFormData({ ...formData, workingPrinciple: content })}
                  placeholder="How does it work?"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advantages">
            <Card>
              <CardHeader>
                <CardTitle>Advantages & Disadvantages</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.advantageDisadvantage}
                  onChange={(content) => setFormData({ ...formData, advantageDisadvantage: content })}
                  placeholder="Pros and Cons..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="apps">
            <Card>
              <CardHeader>
                <CardTitle>Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.applications}
                  onChange={(content) => setFormData({ ...formData, applications: content })}
                  placeholder="Where is it used?"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="related">
            <Card>
              <CardHeader>
                <CardTitle>Related Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button
          variant="ghost"
          onClick={prevTab}
          disabled={currentTabIndex === 0}
        >
          Previous Section
        </Button>
        <div className="flex gap-2">
          {currentTabIndex < tabs.length - 1 ? (
            <Button onClick={nextTab} className="bg-blue-600 hover:bg-blue-700 min-w-[120px]">
              Next Section
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={submitting} className="bg-blue-600 hover:bg-blue-700 min-w-[120px]">
              {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
              Update Post
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
