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
import { getKitById, updateKit } from "../../actions";

export default function EditKitPage() {
  const router = useRouter();
  const params = useParams();
  const kitId = parseInt(params.id as string);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    slug: "",
    name: "",
    description: "",
    images: "",
    price: "",
    badges: "",
    components: "",
    learningOutcomes: "",
    testimonials: "",
    faqs: "",
  });

  useEffect(() => {
    loadKit();
  }, [kitId]);

  const loadKit = async () => {
    try {
      const kit = await getKitById(kitId);
      if (kit) {
        setFormData({
          slug: kit.slug,
          name: kit.name,
          description: kit.description,
          images: kit.images.join('\n'),
          price: kit.price.toString(),
          badges: kit.badges ? kit.badges.join('\n') : "",
          components: kit.components ? kit.components.join('\n') : "",
          learningOutcomes: kit.learningOutcomes ? kit.learningOutcomes.join('\n') : "",
          testimonials: kit.testimonials ? kit.testimonials.join('\n') : "",
          faqs: kit.faqs ? kit.faqs.join('\n') : "",
        });
      }
    } catch (error) {
      console.error("Error loading kit:", error);
      alert("Error loading kit. Please try again.");
      router.push("/admin/kits");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const imagesArray = formData.images.split('\n').filter(img => img.trim());
      const badgesArray = formData.badges ? formData.badges.split('\n').filter(b => b.trim()) : [];
      const componentsArray = formData.components ? formData.components.split('\n').filter(c => c.trim()) : [];
      const learningOutcomesArray = formData.learningOutcomes ? formData.learningOutcomes.split('\n').filter(l => l.trim()) : [];
      const testimonialsArray = formData.testimonials ? formData.testimonials.split('\n').filter(t => t.trim()) : [];
      const faqsArray = formData.faqs ? formData.faqs.split('\n').filter(f => f.trim()) : [];

      const data = {
        slug: formData.slug,
        name: formData.name,
        description: formData.description,
        images: imagesArray,
        price: parseInt(formData.price),
        badges: badgesArray.length > 0 ? badgesArray : undefined,
        components: componentsArray.length > 0 ? componentsArray : undefined,
        learningOutcomes: learningOutcomesArray.length > 0 ? learningOutcomesArray : undefined,
        testimonials: testimonialsArray.length > 0 ? testimonialsArray : undefined,
        faqs: faqsArray.length > 0 ? faqsArray : undefined,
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
                  <Label htmlFor="slug">Slug *</Label>
                  <Input
                    id="slug"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    placeholder="build-your-own-circuit-kit"
                    required
                  />
                  <p className="text-xs text-gray-500">URL-friendly identifier (lowercase, hyphens)</p>
                </div>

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
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Kit description"
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="images">Images (one URL per line) *</Label>
                  <Textarea
                    id="images"
                    name="images"
                    value={formData.images}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                    rows={4}
                    required
                  />
                </div>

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
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Optional Fields</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="badges">Badges (one per line)</Label>
                  <Textarea
                    id="badges"
                    name="badges"
                    value={formData.badges}
                    onChange={handleInputChange}
                    placeholder="Beginner&#10;STEM Learning&#10;DIY Learning"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="components">Components (one per line)</Label>
                  <Textarea
                    id="components"
                    name="components"
                    value={formData.components}
                    onChange={handleInputChange}
                    placeholder="Component 1&#10;Component 2"
                    rows={3}
                  />
                </div>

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

                <div className="space-y-2">
                  <Label htmlFor="testimonials">Testimonials (one per line)</Label>
                  <Textarea
                    id="testimonials"
                    name="testimonials"
                    value={formData.testimonials}
                    onChange={handleInputChange}
                    placeholder="Testimonial 1&#10;Testimonial 2"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="faqs">FAQs (one per line)</Label>
                  <Textarea
                    id="faqs"
                    name="faqs"
                    value={formData.faqs}
                    onChange={handleInputChange}
                    placeholder="FAQ 1&#10;FAQ 2"
                    rows={3}
                  />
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
                  <p className="font-semibold text-gray-900 mb-2">Slug:</p>
                  <p>Use lowercase letters, numbers, and hyphens. This will be used in the URL.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Images:</p>
                  <p>Enter each image URL on a new line. The first image will be the main display image.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Array Fields:</p>
                  <p>For badges, components, learning outcomes, testimonials, and FAQs, enter each item on a new line.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
