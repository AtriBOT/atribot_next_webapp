
"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import NextImage from "next/image";
import Cropper from "react-easy-crop";
import { Button } from "@/components/ui/button";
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
import { toast } from "sonner";
import { Upload, Loader2, User, Camera, X, Check } from "lucide-react";
import { updateStudentProfileAction } from "../student/_actions";
import { uploadImage } from "@/lib/imagekit-client";

interface StudentProfile {
  studentId: string;
  fullName?: string;
  dateOfBirth?: string;
  gender?: string;
  class?: string;
  schoolName?: string;
  parentName?: string;
  parentRelationship?: string;
  parentMobileNumber?: string;
  studentImageUrl?: string;
  currentLevel: number;
  onboardingComplete: boolean;
}

interface EditProfileFormProps {
  profile: StudentProfile;
  isOnboarding?: boolean;
}

// Function to get cropped image
const getCroppedImg = async (
  imageSrc: string,
  pixelCrop: { x: number; y: number; width: number; height: number },
  rotation = 0
): Promise<Blob> => {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Canvas context not available");
  }

  // Set canvas size to crop dimensions
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  // Calculate the rotated image size
  const rotRad = (rotation * Math.PI) / 180;
  const bWidth =
    Math.abs(Math.cos(rotRad) * image.width) +
    Math.abs(Math.sin(rotRad) * image.height);
  const bHeight =
    Math.abs(Math.sin(rotRad) * image.width) +
    Math.abs(Math.cos(rotRad) * image.height);

  // Create a temporary canvas for rotation
  const tmpCanvas = document.createElement("canvas");
  const tmpCtx = tmpCanvas.getContext("2d");

  if (!tmpCtx) {
    throw new Error("Canvas context not available");
  }

  tmpCanvas.width = bWidth;
  tmpCanvas.height = bHeight;

  tmpCtx.translate(bWidth / 2, bHeight / 2);
  tmpCtx.rotate(rotRad);
  tmpCtx.drawImage(image, -image.width / 2, -image.height / 2);

  // Draw the cropped part to final canvas
  ctx.drawImage(
    tmpCanvas,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      }
    }, "image/jpeg");
  });
};

const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.setAttribute("crossOrigin", "anonymous"); // needed to avoid cross-origin issues
    image.src = url;
  });

export default function EditProfileForm({
  profile,
  isOnboarding = false,
}: EditProfileFormProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(isOnboarding);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showCropper, setShowCropper] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    fullName: profile.fullName || "",
    dateOfBirth: profile.dateOfBirth || "",
    gender: profile.gender || "",
    class: profile.class || "",
    schoolName: profile.schoolName || "",
    parentName: profile.parentName || "",
    parentRelationship: profile.parentRelationship || "",
    parentMobileNumber: profile.parentMobileNumber || "",
    studentImageUrl: profile.studentImageUrl || "",
  });

  const onCropComplete = useCallback(
    (_croppedArea: any, croppedAreaPixels: any) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Read the file as data URL for the cropper
    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setShowCropper(true);
    };
    reader.readAsDataURL(file);
  };

  const handleCropConfirm = async () => {
    if (!imageSrc || !croppedAreaPixels) return;

    setIsUploading(true);
    const toastId = toast.loading("Processing image...");

    try {
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      // Create a file from the blob
      const croppedFile = new File([croppedBlob], "profile-image.jpg", {
        type: "image/jpeg",
      });
      
      // Upload the cropped file
      const url = await uploadImage(croppedFile);
      const newFormData = { ...formData, studentImageUrl: url };
      setFormData(newFormData);
      
      // Auto-save the profile to database
      const result = await updateStudentProfileAction(newFormData);
      
      if (result.success) {
        toast.success("Image uploaded and profile updated!", { id: toastId });
        router.refresh();
      } else {
        toast.error(result.error || "Image uploaded but failed to update profile", { id: toastId });
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image", { id: toastId });
    } finally {
      setIsUploading(false);
      setShowCropper(false);
      setImageSrc(null);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await updateStudentProfileAction({
        ...formData,
        onboardingComplete: true,
      });

      if (result.success) {
        toast.success("Profile updated successfully!");
        setIsOpen(false);
        router.refresh();
      } else {
        toast.error(result.error || "Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button className="bg-blue-600 hover:bg-blue-700">Edit Profile</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isOnboarding ? "Complete Your Profile" : "Edit Your Profile"}
            </DialogTitle>
            <DialogDescription>
              {isOnboarding
                ? "Fill in your profile information to get started!"
                : "Update your personal and contact information below."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Image Upload Section */}
            <div className="flex flex-col items-center justify-center space-y-4 py-4">
              <div className="relative group">
                {formData.studentImageUrl ? (
                  <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500">
                    <NextImage
                      src={formData.studentImageUrl}
                      alt="Student Profile"
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-100 border-4 border-dashed border-gray-300 flex items-center justify-center">
                    <User className="h-12 w-12 text-gray-400" />
                  </div>
                )}
                <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer shadow-lg transition-colors">
                  {isUploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Camera className="h-4 w-4" />
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    disabled={isUploading}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-sm text-gray-500">Click the camera icon to upload a profile picture</p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name of student</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="Full name"
                required={isOnboarding}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) =>
                  setFormData({ ...formData, dateOfBirth: e.target.value })
                }
                required={isOnboarding}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) =>
                  setFormData({ ...formData, gender: value })
                }
              >
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="class">Class / Grade</Label>
              <Input
                id="class"
                value={formData.class}
                onChange={(e) =>
                  setFormData({ ...formData, class: e.target.value })
                }
                placeholder="e.g. 6th"
                required={isOnboarding}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="schoolName">School Name</Label>
              <Input
                id="schoolName"
                value={formData.schoolName}
                onChange={(e) =>
                  setFormData({ ...formData, schoolName: e.target.value })
                }
                placeholder="Your school"
                required={isOnboarding}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="parentRelationship">Parent Relationship</Label>
              <Select
                value={formData.parentRelationship}
                onValueChange={(value) =>
                  setFormData({ ...formData, parentRelationship: value })
                }
              >
                <SelectTrigger id="parentRelationship">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="father">Father</SelectItem>
                  <SelectItem value="mother">Mother</SelectItem>
                  <SelectItem value="guardian">Guardian</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="parentMobileNumber">Parent Mobile Number</Label>
              <Input
                id="parentMobileNumber"
                value={formData.parentMobileNumber}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    parentMobileNumber: e.target.value,
                  })
                }
                placeholder="+91 98765 43210"
                required={isOnboarding}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            {!isOnboarding && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : isOnboarding
                ? "Complete Profile"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>

    {/* Crop Modal */}
    <Dialog open={showCropper} onOpenChange={setShowCropper}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>Crop Your Profile Picture</DialogTitle>
          <DialogDescription>Adjust the crop area to your liking</DialogDescription>
        </DialogHeader>
        <div className="relative w-full h-[400px] bg-black">
          {imageSrc && (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={setCrop}
              onCropComplete={onCropComplete}
              onZoomChange={setZoom}
            />
          )}
        </div>
        <div className="flex items-center justify-between p-4 border-t">
          <Button
            variant="outline"
            onClick={() => {
              setShowCropper(false);
              setImageSrc(null);
              if (fileInputRef.current) fileInputRef.current.value = "";
            }}
          >
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Zoom:</span>
              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-32"
              />
            </div>
            <Button
              onClick={handleCropConfirm}
              disabled={isUploading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isUploading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Check className="w-4 h-4 mr-2" />
              )}
              {isUploading ? "Processing..." : "Crop & Save"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
    </>
  );
}
