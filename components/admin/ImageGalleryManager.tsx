"use client";

import { useState, useRef, useCallback } from "react";
import { X, GripVertical, Plus, Link as LinkIcon, Upload, Loader2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uploadImage } from "@/lib/imagekit-client";
import { toast } from "sonner";

interface ImageGalleryManagerProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export function ImageGalleryManager({ images, onChange }: ImageGalleryManagerProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [urlError, setUrlError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag state
  const dragIndex = useRef<number | null>(null);
  const dragOverIndex = useRef<number | null>(null);

  // ─── Drag & Drop handlers ────────────────────────────────────────────────
  const handleDragStart = (index: number) => {
    dragIndex.current = index;
  };

  const handleDragEnter = (index: number) => {
    dragOverIndex.current = index;
  };

  const handleDragEnd = () => {
    const from = dragIndex.current;
    const to = dragOverIndex.current;
    if (from === null || to === null || from === to) {
      dragIndex.current = null;
      dragOverIndex.current = null;
      return;
    }
    const updated = [...images];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    onChange(updated);
    dragIndex.current = null;
    dragOverIndex.current = null;
  };

  // ─── Remove image ────────────────────────────────────────────────────────
  const handleRemove = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ─── Add image via URL ───────────────────────────────────────────────────
  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setUrlError("Please enter a URL.");
      return;
    }
    try {
      new URL(trimmed); // basic validation
    } catch {
      setUrlError("Please enter a valid URL.");
      return;
    }
    onChange([...images, trimmed]);
    setUrlInput("");
    setUrlError("");
    setShowPopup(false);
  };

  // ─── Upload image ──────────────────────────────────────────────────────
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const toastId = toast.loading("Uploading image...");

    try {
      const url = await uploadImage(file);
      onChange([...images, url]);
      toast.success("Image uploaded successfully", { id: toastId });
      setShowPopup(false);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image", { id: toastId });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handlePopupKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleAddUrl();
    if (e.key === "Escape") {
      setShowPopup(false);
      setUrlInput("");
      setUrlError("");
    }
  };

  return (
    <div className="space-y-3">
      <Label>Images *</Label>

      {/* ── Grid ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3">
        {/* Existing image tiles */}
        {images.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragEnter={() => handleDragEnter(idx)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            className="relative group w-24 h-24 rounded-lg border-2 border-gray-200 bg-gray-50 overflow-hidden cursor-grab active:cursor-grabbing select-none transition-shadow hover:shadow-md hover:border-blue-400"
            title="Drag to reorder"
          >
            {/* Image preview */}
            <img
              src={src}
              alt={`Kit image ${idx + 1}`}
              className="w-full h-full object-cover pointer-events-none"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='11'%3ENo image%3C/text%3E%3C/svg%3E";
              }}
            />

            {/* Drag handle overlay (top-left) */}
            <div className="absolute top-1 left-1 text-white drop-shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <GripVertical className="w-4 h-4" />
            </div>

            {/* First badge */}
            {idx === 0 && (
              <div className="absolute bottom-0 left-0 right-0 bg-blue-600/80 text-white text-[9px] text-center py-0.5 font-semibold uppercase tracking-wide pointer-events-none">
                Main
              </div>
            )}

            {/* Remove button */}
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              title="Remove image"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}

        {/* ── Add Image Button ─────────────────────────────────────────── */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowPopup((v) => !v);
              setUrlError("");
            }}
            className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50 flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-blue-500 transition-all"
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs font-medium leading-tight text-center">
              add image
            </span>
          </button>

          {/* ── Popup ──────────────────────────────────────────────────── */}
          {showPopup && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => {
                  setShowPopup(false);
                  setUrlInput("");
                  setUrlError("");
                }}
              />

              {/* Popup card */}
              <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-72 bg-white border border-gray-200 rounded-xl shadow-xl p-4 space-y-3">
                <p className="text-sm font-semibold text-gray-700">Add Image</p>

                {/* URL input row */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <LinkIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                    <input
                      autoFocus
                      type="url"
                      value={urlInput}
                      onChange={(e) => {
                        setUrlInput(e.target.value);
                        setUrlError("");
                      }}
                      onKeyDown={handlePopupKeyDown}
                      placeholder="enter url"
                      className="w-full pl-7 pr-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddUrl}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap"
                  >
                    Add
                  </button>
                </div>

                {urlError && (
                  <p className="text-xs text-red-500">{urlError}</p>
                )}

                <div className="relative">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-600 border border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    {isUploading ? "Uploading..." : "Upload Image"}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {images.length === 0 && (
        <p className="text-xs text-red-500">Please add at least one image.</p>
      )}
      <p className="text-xs text-gray-400">
        Drag thumbnails to reorder. The first image is shown as the main image.
      </p>
    </div>
  );
}
