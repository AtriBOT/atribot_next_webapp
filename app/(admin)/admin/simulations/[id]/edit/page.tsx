"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getSimulationById, updateSimulation, getCategories, getLessons, createCategory } from "../../_actions";
import { toast } from "sonner";
import { ImageGalleryManager } from "@/components/admin/ImageGalleryManager";

export default function EditSimulationPage() {
  const router = useRouter();
  const params = useParams();
  const simulationId = parseInt(params.id as string);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [submittingCategory, setSubmittingCategory] = useState(false);
  const [categoryFormData, setCategoryFormData] = useState({
    name: "",
    slug: "",
    description: "",
  });
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    thumbnail: "",
    description: "",
    url: "",
    lessonId: "",
    categoryId: "",
    topics: "",
    learningGoals: "",
    inclusiveFeatures: "",
    systemRequirements: "",
    published: false,
  });

  useEffect(() => {
    loadData();
  }, [simulationId]);

  const loadData = async () => {
    try {
      const [simulation, catsResult, lessonsData] = await Promise.all([
        getSimulationById(simulationId),
        getCategories("simulation"),
        getLessons(),
      ]);
      
      if (simulation) {
        setImages(simulation.images || []);
        setCategories((catsResult.success && catsResult.data) ? catsResult.data : []);
        setLessons(lessonsData);
        
        setFormData({
          name: simulation.name,
          slug: simulation.slug,
          thumbnail: simulation.thumbnail || "",
          description: simulation.description || "",
          url: simulation.url || "",
          lessonId: simulation.lessonId?.toString() || "",
          categoryId: simulation.categoryId?.toString() || "",
          topics: simulation.topics?.join('\n') || "",
          learningGoals: simulation.learningGoals?.join('\n') || "",
          inclusiveFeatures: simulation.inclusiveFeatures?.join('\n') || "",
          systemRequirements: simulation.systemRequirements || "",
          published: simulation.published,
        });
        setSlugManuallyEdited(true);
      }
    } catch (error) {
      console.error("Error loading simulation:", error);
      alert("Error loading simulation. Please try again.");
      router.push("/admin/simulations");
    } finally {
      setLoading(false);
    }
  };

  const generateCategorySlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleCategoryNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setCategoryFormData((prev) => ({
      ...prev,
      name,
      slug: prev.slug === generateCategorySlug(prev.name) ? generateCategorySlug(name) : prev.slug,
    }));
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingCategory(true);
    try {
      const result = await createCategory(categoryFormData);
      if (result.success && result.data) {
        toast.success("Category created!");
        setFormData((prev) => ({
          ...prev,
          categoryId: result.data.id.toString(),
        }));
        setCategoryFormData({ name: "", slug: "", description: "" });
        setIsCategoryDialogOpen(false);
        // Reload categories to include the new one
        await loadData();
      } else {
        toast.error(result.error || "Failed to create category");
      }
    } catch (error) {
      console.error("Error creating category:", error);
      toast.error("Failed to create category");
    } finally {
      setSubmittingCategory(false);
    }
  };

  const toSlug = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as any;
    if (name === "slug") {
      setSlugManuallyEdited(true);
      setFormData(prev => ({ ...prev, slug: value }));
    } else if (name === "name") {
      setFormData(prev => ({
        ...prev,
        name: value,
        slug: slugManuallyEdited ? prev.slug : toSlug(value),
      }));
    } else if (type === "checkbox") {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const topicsArray = formData.topics ? formData.topics.split('\n').filter(t => t.trim()) : [];
      const learningGoalsArray = formData.learningGoals ? formData.learningGoals.split('\n').filter(g => g.trim()) : [];
      const inclusiveFeaturesArray = formData.inclusiveFeatures ? formData.inclusiveFeatures.split('\n').filter(f => f.trim()) : [];

      const data = {
        name: formData.name,
        slug: formData.slug,
        thumbnail: formData.thumbnail || null,
        description: formData.description || null,
        images: images.length > 0 ? images : null,
        url: formData.url || null,
        lessonId: formData.lessonId ? parseInt(formData.lessonId) : null,
        categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
        topics: topicsArray.length > 0 ? topicsArray : null,
        learningGoals: learningGoalsArray.length > 0 ? learningGoalsArray : null,
        inclusiveFeatures: inclusiveFeaturesArray.length > 0 ? inclusiveFeaturesArray : null,
        systemRequirements: formData.systemRequirements || null,
        published: formData.published,
      };

      await updateSimulation(simulationId, data);
      router.push("/admin/simulations");
    } catch (error) {
      console.error("Error updating simulation:", error);
      alert("Error updating simulation. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/simulations">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Simulation</h1>
            <p className="text-gray-500 mt-1">Update simulation information</p>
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
                <CardTitle>Simulation Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Simulation Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="LED Lighting Simulation"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Slug *</Label>
                  <Input
                    id="slug"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    placeholder="led-lighting-simulation"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                 <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Simulation description"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="thumbnail">Thumbnail URL</Label>
                  <Input
                    id="thumbnail"
                    name="thumbnail"
                    value={formData.thumbnail}
                    onChange={handleInputChange}
                    placeholder="https://example.com/thumbnail.jpg"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="url">Simulation URL</Label>
                  <Input
                    id="url"
                    name="url"
                    value={formData.url}
                    onChange={handleInputChange}
                    placeholder="/simulations/led-lighting.html"
                  />
                </div>

                <ImageGalleryManager images={images} onChange={setImages} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Learning & Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="topics">Topics (one per line)</Label>
                  <Textarea
                    id="topics"
                    name="topics"
                    value={formData.topics}
                    onChange={handleInputChange}
                    placeholder="Cell Membrane&#10;Diffusion&#10;Active Transport"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="learningGoals">Learning Goals (one per line)</Label>
                  <Textarea
                    id="learningGoals"
                    name="learningGoals"
                    value={formData.learningGoals}
                    onChange={handleInputChange}
                    placeholder="Predict how molecules and ions with specific size and charge properties will move through the membrane..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="inclusiveFeatures">Inclusive Features (one per line)</Label>
                  <Textarea
                    id="inclusiveFeatures"
                    name="inclusiveFeatures"
                    value={formData.inclusiveFeatures}
                    onChange={handleInputChange}
                    placeholder="Alternative Input&#10;Sound and Sonification"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>System Requirements</Label>
                 <Textarea
                    id="systemRequirements"
                    name="systemRequirements"
                    value={formData.systemRequirements}
                    onChange={handleInputChange}
                    placeholder="HTML5 simulations can run on iPads, Chromebooks, PCs, and Linux..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
              <Label htmlFor="categoryId">Category</Label>
              <div className="flex gap-2">
                <Select
                  value={formData.categoryId}
                  onValueChange={(value) => handleSelectChange("categoryId", value)}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  type="button" 
                  onClick={() => setIsCategoryDialogOpen(true)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

                <div className="space-y-2">
                  <Label htmlFor="lessonId">Lesson</Label>
                  <Select
                    value={formData.lessonId}
                    onValueChange={(value) => handleSelectChange("lessonId", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select lesson" />
                    </SelectTrigger>
                    <SelectContent>
                      {lessons.map((lesson) => (
                        <SelectItem key={lesson.id} value={lesson.id.toString()}>
                          {lesson.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="published">Published</Label>
                  <Switch
                    id="published"
                    name="published"
                    checked={formData.published}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, published: checked }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>

      <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Name</Label>
              <Input
                id="category-name"
                required
                value={categoryFormData.name}
                onChange={handleCategoryNameChange}
                placeholder="e.g. Arduino Simulations"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category-slug">Slug</Label>
              <Input
                id="category-slug"
                required
                value={categoryFormData.slug}
                onChange={(e) => setCategoryFormData({ ...categoryFormData, slug: e.target.value })}
                placeholder="arduino-simulations"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category-description">Description (Optional)</Label>
              <Textarea
                id="category-description"
                value={categoryFormData.description}
                onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                placeholder="Brief description of the category..."
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCategoryDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submittingCategory}>
                {submittingCategory ? "Creating..." : "Create Category"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
