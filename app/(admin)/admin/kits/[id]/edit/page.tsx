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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getKitById, updateKit } from "../../actions";
import { getAllCourses } from "../../../learn/actions";
import { ImageGalleryManager } from "@/components/admin/ImageGalleryManager";
import { ComponentManager } from "@/components/admin/ComponentManager";
import { TestimonialManager } from "@/components/admin/TestimonialManager";
import { FAQManager } from "@/components/admin/FAQManager";

export default function EditKitPage() {
  const router = useRouter();
  const params = useParams();
  const kitId = parseInt(params.id as string);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [components, setComponents] = useState<{ name: string; image: string }[]>([]);
  const [formData, setFormData] = useState({
    slug: "",
    name: "",
    description: "",
    price: "",
    offerPrice: "",
    components: "",
    learningOutcomes: "",
    testimonials: "",
    faqs: "",
    courseId: "",
  });
  const [descriptionError, setDescriptionError] = useState("");
  const [testimonials, setTestimonials] = useState<string[]>([]);
  const [faqs, setFaqs] = useState<string[]>([]);
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    loadKit();
  }, [kitId]);

  const loadKit = async () => {
    try {
      const [kit, coursesData] = await Promise.all([
        getKitById(kitId),
        getAllCourses()
      ]);
      
      if (kit) {
        setImages(kit.images);
        setComponents(kit.components ? kit.components.map((c: string) => {
  try {
    const parsed = JSON.parse(c);
    return {
      name: parsed.name || c,
      image: parsed.image || ""
    };
  } catch {
    return { name: c, image: "" };
  }
}) : []);
        
        // Parse testimonials and FAQs from database
        setTestimonials(kit.testimonials || []);
        setFaqs(kit.faqs || []);
        setCourses(coursesData);
        
        setFormData({
          slug: kit.slug,
          name: kit.name,
          description: kit.description,
          price: kit.price.toString(),
          offerPrice: kit.offerPrice != null ? kit.offerPrice.toString() : "",
          components: "",
          learningOutcomes: kit.learningOutcomes ? kit.learningOutcomes.join('\n') : "",
          testimonials: kit.testimonials ? kit.testimonials.join('\n') : "",
          faqs: kit.faqs ? kit.faqs.join('\n') : "",
          courseId: kit.courseId?.toString() || "none",
        });
        // Treat the existing slug as manually set so editing the name won't overwrite it
        setSlugManuallyEdited(true);
      }
    } catch (error) {
      console.error("Error loading kit:", error);
      alert("Error loading kit. Please try again.");
      router.push("/admin/kits");
    } finally {
      setLoading(false);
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
    const { name, value } = e.target;
    if (name === "slug") {
      setSlugManuallyEdited(true);
      setFormData(prev => ({ ...prev, slug: value }));
    } else if (name === "name") {
      setFormData(prev => ({
        ...prev,
        name: value,
        slug: slugManuallyEdited ? prev.slug : toSlug(value),
      }));
    } else if (name === "description") {
      // Check word count
      const wordCount = value.trim().split(/\s+/).filter(word => word.length > 0).length;
      if (wordCount > 25) {
        setDescriptionError("Description must be 25 words or less");
      } else {
        setDescriptionError("");
      }
      setFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const componentsArray = components.length > 0 ? components : undefined;
      const learningOutcomesArray = formData.learningOutcomes ? formData.learningOutcomes.split('\n').filter(l => l.trim()) : [];
      const testimonialsArray = formData.testimonials ? formData.testimonials.split('\n').filter(t => t.trim()) : [];
      const faqsArray = formData.faqs ? formData.faqs.split('\n').filter(f => f.trim()) : [];

      // Validate required fields
      if (images.length === 0) {
        alert("Please add at least one image.");
        setSaving(false);
        return;
      }
      
      // Validate description word count
      const descriptionWordCount = formData.description.trim().split(/\s+/).filter(word => word.length > 0).length;
      if (descriptionWordCount > 25) {
        alert("Description must be 25 words or less.");
        setSaving(false);
        return;
      }
      
      const parsedPrice = parseInt(formData.price);
      if (isNaN(parsedPrice) || parsedPrice <= 0) {
        alert("Please enter a valid price.");
        setSaving(false);
        return;
      }
      const parsedOfferPrice = formData.offerPrice ? parseInt(formData.offerPrice) : undefined;
      if (parsedOfferPrice !== undefined && (isNaN(parsedOfferPrice) || parsedOfferPrice <= 0)) {
        alert("Please enter a valid offer price.");
        setSaving(false);
        return;
      }

      const data = {
        slug: formData.slug,
        name: formData.name,
        description: formData.description,
        images,
        price: parsedPrice,
        offerPrice: parsedOfferPrice,
        components: componentsArray && componentsArray.length > 0 ? componentsArray.map(c => JSON.stringify(c)) : undefined,
        learningOutcomes: learningOutcomesArray.length > 0 ? learningOutcomesArray : undefined,
        testimonials: testimonials.length > 0 ? testimonials : undefined,
        faqs: faqs.length > 0 ? faqs : undefined,
        courseId: formData.courseId && formData.courseId !== "none" ? parseInt(formData.courseId) : null,
      };

      await updateKit(kitId, data);
      router.push("/admin/kits");
    } catch (error) {
      console.error("Error updating kit:", error);
      alert("Error updating kit. Please try again.");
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
          <Link href="/admin/kits">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit Kit</h1>
            <p className="text-gray-500 mt-1">Update kit information</p>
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
                <CardTitle>Kit Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Kit Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Build Your Own Circuit Kit"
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
                    placeholder="build-your-own-circuit-kit"
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Auto-generated from name — you can edit it manually.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Kit description"
                    rows={4}
                    required
                    className={descriptionError ? "border-red-500" : ""}
                  />
                  {descriptionError && (
                    <p className="text-xs text-red-500">{descriptionError}</p>
                  )}
                </div>

                <ImageGalleryManager images={images} onChange={setImages} />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₹) *</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="2499"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="offerPrice">
                      Offer Price (₹)
                      <span className="ml-1 text-xs font-normal text-gray-400">(optional)</span>
                    </Label>
                    <Input
                      id="offerPrice"
                      name="offerPrice"
                      type="number"
                      value={formData.offerPrice}
                      onChange={handleInputChange}
                      placeholder="1999"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Selection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="courseId">Linked Course (Optional)</Label>
                  <Select
                    value={formData.courseId}
                    onValueChange={(value) => handleInputChange({
                      target: { name: "courseId", value }
                    } as any)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No course selected</SelectItem>
                      {courses.map((course: any) => (
                        <SelectItem key={course.id} value={course.id.toString()}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Optional Fields</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ComponentManager
                  components={components}
                  onChange={setComponents}
                />

                <div className="space-y-2">
                  <Label htmlFor="learningOutcomes">Learning Outcomes (one per line)</Label>
                  <Textarea
                    id="learningOutcomes"
                    name="learningOutcomes"
                    value={formData.learningOutcomes}
                    onChange={handleInputChange}
                    placeholder="Robotics Fundamentals&#10;Basic Electronics"
                    rows={3}
                  />
                </div>

                <TestimonialManager testimonials={testimonials} onChange={setTestimonials} />

                <FAQManager faqs={faqs} onChange={setFaqs} />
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
                  <p className="font-semibold text-gray-900 mb-2">Slug:</p>
                  <p>Use lowercase letters, numbers, and hyphens. This will be used in the URL.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Images:</p>
                  <p>Enter each image URL on a new line. The first image will be the main display image.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Array Fields:</p>
                  <p>For components, learning outcomes, testimonials, and FAQs, enter each item on a new line.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
