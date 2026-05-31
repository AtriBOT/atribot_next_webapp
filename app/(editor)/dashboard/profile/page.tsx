"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Save, Loader2, Image as ImageIcon, Globe } from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";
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
import { getMyProfile, updateMyProfile } from "./_actions";
import { toast } from "sonner";
import Image from "next/image";
import TiptapEditor from "@/components/editor/TiptapEditor";

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    displayName: "",
    slug: "",
    avatar: "",
    bio: "",
    shortBio: "",
    website: "",
    twitter: "",
    linkedin: "",
    github: "",
    youtube: "",
    isPublic: true,
  });

  useEffect(() => {
    async function fetchProfile() {
      const result = await getMyProfile();
      if (result.success && result.data) {
        const d = result.data;
        setFormData({
          displayName: d.displayName || "",
          slug: d.slug || "",
          avatar: d.avatar || "",
          bio: d.bio || "",
          shortBio: d.shortBio || "",
          website: d.website || "",
          twitter: d.twitter || "",
          linkedin: d.linkedin || "",
          github: d.github || "",
          youtube: d.youtube || "",
          isPublic: d.isPublic ?? true,
        });
      }
      setLoading(false);
    }
    fetchProfile();
  }, []);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData((prev) => ({
      ...prev,
      displayName: name,
      slug: prev.slug === generateSlug(prev.displayName) ? generateSlug(name) : prev.slug,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.displayName || !formData.slug) {
      toast.error("Name and Slug are required");
      return;
    }

    setSaving(true);
    const result = await updateMyProfile(formData);

    if (result.success) {
      toast.success("Profile updated successfully");
    } else {
      toast.error(result.error || "Failed to update profile");
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-500 mt-1">Manage your public author profile</p>
        </div>
        <Button onClick={handleSubmit} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Public Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    value={formData.displayName}
                    onChange={handleNameChange}
                    placeholder="e.g. Uday Kiran"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Profile Slug</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="uday-kiran"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="shortBio">Short Bio (for author cards)</Label>
                <Textarea
                  id="shortBio"
                  value={formData.shortBio}
                  onChange={(e) => setFormData({ ...formData, shortBio: e.target.value })}
                  placeholder="A brief introduction..."
                  rows={2}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50/50">
                <div className="space-y-0.5">
                  <Label>Public Visibility</Label>
                  <p className="text-xs text-gray-500">Show your profile on the public website</p>
                </div>
                <Select
                  value={formData.isPublic ? "true" : "false"}
                  onValueChange={(value) => setFormData({ ...formData, isPublic: value === "true" })}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Public</SelectItem>
                    <SelectItem value="false">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Full Biography</CardTitle>
            </CardHeader>
            <CardContent>
              <TiptapEditor
                content={formData.bio}
                onChange={(content) => setFormData({ ...formData, bio: content })}
                placeholder="Write a detailed biography..."
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Avatar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center gap-4">
                <div className="relative h-32 w-32 overflow-hidden rounded-full border bg-gray-50">
                  {formData.avatar ? (
                    <Image
                      src={formData.avatar}
                      alt="Avatar Preview"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-300">
                      <ImageIcon className="h-12 w-12" />
                    </div>
                  )}
                </div>
                <Input
                  value={formData.avatar}
                  onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  placeholder="Avatar URL"
                  className="text-xs"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1.5">
                  <Globe className="h-3 w-3" /> Website
                </Label>
                <Input
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://atribot.com"
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1.5">
                  <FaTwitter className="h-3 w-3" /> Twitter / X
                </Label>
                <Input
                  value={formData.twitter}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                  placeholder="https://twitter.com/..."
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1.5">
                  <FaLinkedin className="h-3 w-3" /> LinkedIn
                </Label>
                <Input
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1.5">
                  <FaGithub className="h-3 w-3" /> GitHub
                </Label>
                <Input
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  placeholder="https://github.com/..."
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1.5">
                  <FaYoutube className="h-3 w-3" /> YouTube
                </Label>
                <Input
                  value={formData.youtube}
                  onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
                  placeholder="https://youtube.com/@..."
                  className="h-9 text-sm"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
