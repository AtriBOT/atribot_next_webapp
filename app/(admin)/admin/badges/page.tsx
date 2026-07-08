"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Loader2,
  Edit,
  Trash2,
  Award,
  X,
  Upload
} from "lucide-react";
import {
  getAllBadgesAdmin,
  createBadgeAdmin,
  updateBadgeAdmin,
  deleteBadgeAdmin,
} from "../_actions";
import { toast } from "sonner";
import { uploadImage } from "@/lib/imagekit-client";

export default function BadgesPage() {
  const [badges, setBadges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedBadge, setSelectedBadge] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    type: "project",
    requirementType: "project_count",
    requirementValue: 1,
    courseId: "",
    order: 0,
  });

  useEffect(() => {
    fetchBadges();
  }, []);

  async function fetchBadges() {
    setLoading(true);
    const result = await getAllBadgesAdmin();
    if (result.success) {
      setBadges(result.data || []);
    } else {
      toast.error(result.error || "Failed to load badges");
    }
    setLoading(false);
  }

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const url = await uploadImage(file);
      setFormData({ ...formData, image: url });
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleOpenCreateDialog = () => {
    setFormData({
      name: "",
      description: "",
      image: "",
      type: "project",
      requirementType: "project_count",
      requirementValue: 1,
      courseId: "",
      order: 0,
    });
    setIsCreateDialogOpen(true);
  };

  const handleOpenEditDialog = (badge: any) => {
    setSelectedBadge(badge);
    setFormData({
      name: badge.name,
      description: badge.description,
      image: badge.image || "",
      type: badge.type,
      requirementType: badge.requirementType,
      requirementValue: badge.requirementValue,
      courseId: badge.courseId?.toString() || "",
      order: badge.order || 0,
    });
    setIsEditDialogOpen(true);
  };

  const handleCreateBadge = async () => {
    if (!formData.name || !formData.description) {
      toast.error("Please fill in name and description");
      return;
    }
    setIsSaving(true);
    const result = await createBadgeAdmin({
      ...formData,
      requirementValue: Number(formData.requirementValue),
      order: Number(formData.order),
      courseId: formData.courseId ? Number(formData.courseId) : undefined,
    });
    if (result.success) {
      toast.success("Badge created successfully");
      setIsCreateDialogOpen(false);
      await fetchBadges();
    } else {
      toast.error(result.error || "Failed to create badge");
    }
    setIsSaving(false);
  };

  const handleUpdateBadge = async () => {
    if (!selectedBadge) return;
    setIsSaving(true);
    const result = await updateBadgeAdmin(selectedBadge.id, {
      ...formData,
      requirementValue: Number(formData.requirementValue),
      order: Number(formData.order),
      courseId: formData.courseId ? Number(formData.courseId) : undefined,
    });
    if (result.success) {
      toast.success("Badge updated successfully");
      setIsEditDialogOpen(false);
      await fetchBadges();
    } else {
      toast.error(result.error || "Failed to update badge");
    }
    setIsSaving(false);
  };

  const handleDeleteBadge = async (badgeId: number) => {
    if (!confirm("Are you sure you want to delete this badge?")) return;
    const result = await deleteBadgeAdmin(badgeId);
    if (result.success) {
      toast.success("Badge deleted successfully");
      await fetchBadges();
    } else {
      toast.error(result.error || "Failed to delete badge");
    }
  };

  const getRequirementText = (badge: any) => {
    switch (badge.requirementType) {
      case "project_count":
        return `Submit ${badge.requirementValue} project${badge.requirementValue > 1 ? "s" : ""}`;
      case "approved_projects":
        return `Get ${badge.requirementValue} project${badge.requirementValue > 1 ? "s" : ""} approved`;
      default:
        return "Complete requirement";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Badges</h1>
          <p className="text-sm text-gray-500">Create and manage achievement badges</p>
        </div>
        <Button onClick={handleOpenCreateDialog} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" />
          Create Badge
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="ml-2">Loading badges...</span>
            </div>
          ) : badges.length === 0 ? (
            <div className="text-center py-12">
              <Award className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No badges yet</h3>
              <p className="text-sm text-gray-500 mt-1">Create your first badge to get started!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {badges.map((badge) => (
                <Card key={badge.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        {badge.image ? (
                          <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200">
                            <img src={badge.image} alt={badge.name} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                            <Award className="h-8 w-8 text-blue-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{badge.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{badge.description}</p>
                        <div className="mt-2">
                          <Badge variant="outline" className="text-xs">
                            {getRequirementText(badge)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenEditDialog(badge)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBadge(badge.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-1 text-red-600" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Badge Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Badge</DialogTitle>
            <DialogDescription>Create a new achievement badge for students</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Badge name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                className="flex min-h-[80px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe what this badge is for"
              />
            </div>
            <div className="space-y-2">
              <Label>Image</Label>
              {formData.image ? (
                <div className="flex items-center gap-3">
                  <img src={formData.image} alt="Badge preview" className="w-16 h-16 rounded-full object-cover border border-gray-200" />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFormData({ ...formData, image: "" })}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Remove
                  </Button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-md p-6 cursor-pointer hover:border-blue-500 hover:bg-blue-50">
                  {isUploadingImage ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <Upload className="h-5 w-5" />
                      <span className="text-sm">Upload an image for the badge</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploadingImage}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="course">Course</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="order">Order</Label>
                <Input
                  id="order"
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="requirementType">Requirement Type</Label>
              <Select
                value={formData.requirementType}
                onValueChange={(value) => setFormData({ ...formData, requirementType: value })}
              >
                <SelectTrigger id="requirementType">
                  <SelectValue placeholder="Select requirement" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="project_count">Project Count</SelectItem>
                  <SelectItem value="approved_projects">Approved Projects</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="requirementValue">Requirement Value</Label>
              <Input
                id="requirementValue"
                type="number"
                value={formData.requirementValue}
                onChange={(e) => setFormData({ ...formData, requirementValue: Number(e.target.value) })}
                placeholder="1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setIsCreateDialogOpen(false)}
              disabled={isSaving || isUploadingImage}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateBadge}
              disabled={isSaving || isUploadingImage}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Badge"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Badge Dialog */}
      {selectedBadge && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit Badge</DialogTitle>
              <DialogDescription>Update the badge details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <textarea
                  id="edit-description"
                  className="flex min-h-[80px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Image</Label>
                {formData.image ? (
                  <div className="flex items-center gap-3">
                    <img src={formData.image} alt="Badge preview" className="w-16 h-16 rounded-full object-cover border border-gray-200" />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setFormData({ ...formData, image: "" })}
                    >
                      <X className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-md p-6 cursor-pointer hover:border-blue-500 hover:bg-blue-50">
                    {isUploadingImage ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        <Upload className="h-5 w-5" />
                        <span className="text-sm">Upload an image for the badge</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={isUploadingImage}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-type">Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger id="edit-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="project">Project</SelectItem>
                      <SelectItem value="course">Course</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-order">Order</Label>
                  <Input
                    id="edit-order"
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-requirementType">Requirement Type</Label>
                <Select
                  value={formData.requirementType}
                  onValueChange={(value) => setFormData({ ...formData, requirementType: value })}
                >
                  <SelectTrigger id="edit-requirementType">
                    <SelectValue placeholder="Select requirement" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="project_count">Project Count</SelectItem>
                    <SelectItem value="approved_projects">Approved Projects</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-requirementValue">Requirement Value</Label>
                <Input
                  id="edit-requirementValue"
                  type="number"
                  value={formData.requirementValue}
                  onChange={(e) => setFormData({ ...formData, requirementValue: Number(e.target.value) })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
                disabled={isSaving || isUploadingImage}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpdateBadge}
                disabled={isSaving || isUploadingImage}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Badge"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
