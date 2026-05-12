"use client";

import { useState, useRef, useCallback } from "react";
import { X, GripVertical, Plus, Edit, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TestimonialManagerProps {
  testimonials: string[];
  onChange: (testimonials: string[]) => void;
}

interface TestimonialData {
  parentName: string;
  childName: string;
  childAge: string;
  rating: number;
  review: string;
}

export function TestimonialManager({ testimonials, onChange }: TestimonialManagerProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [parentName, setParentName] = useState("");
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [testimonialError, setTestimonialError] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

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
    const updated = [...testimonials];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    onChange(updated);
    dragIndex.current = null;
    dragOverIndex.current = null;
  };

  // ─── Remove testimonial ───────────────────────────────────────────────────
  const handleRemove = (index: number) => {
    const updated = testimonials.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ─── Parse testimonial data ───────────────────────────────────────────────
  const parseTestimonial = (testimonial: string): TestimonialData => {
    try {
      return JSON.parse(testimonial);
    } catch {
      // Fallback for old format testimonials
      return {
        parentName: "Anonymous Parent",
        childName: "",
        childAge: "",
        rating: 5,
        review: testimonial
      };
    }
  };

  // ─── Add testimonial ───────────────────────────────────────────────
  const handleAdd = () => {
    setTestimonialError("");

    if (!parentName.trim()) {
      setTestimonialError("Parent name is required");
      return;
    }

    if (!review.trim()) {
      setTestimonialError("Review is required");
      return;
    }

    const testimonialData: TestimonialData = {
      parentName: parentName.trim(),
      childName: childName.trim(),
      childAge: childAge.trim(),
      rating,
      review: review.trim()
    };

    const newTestimonial = JSON.stringify(testimonialData);
    let updated;
    if (isEditMode && editingIndex !== null) {
      // Update existing testimonial
      updated = [...testimonials];
      updated[editingIndex] = newTestimonial;
    } else {
      // Add new testimonial
      updated = [...testimonials, newTestimonial];
    }
    
    onChange(updated);

    // Reset form
    resetForm();
  };

  // ─── Edit testimonial ───────────────────────────────────────────────
  const handleEdit = (index: number) => {
    const testimonialData = parseTestimonial(testimonials[index]);
    setParentName(testimonialData.parentName);
    setChildName(testimonialData.childName);
    setChildAge(testimonialData.childAge);
    setRating(testimonialData.rating);
    setReview(testimonialData.review);
    setIsEditMode(true);
    setEditingIndex(index);
    setShowPopup(true);
    setTestimonialError("");
  };

  // ─── Reset form ───────────────────────────────────────────────────
  const resetForm = () => {
    setParentName("");
    setChildName("");
    setChildAge("");
    setRating(5);
    setReview("");
    setShowPopup(false);
    setIsEditMode(false);
    setEditingIndex(null);
    setTestimonialError("");
  };

  // ─── Popup handlers ───────────────────────────────────────────────
  const handlePopupKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
    if (e.key === "Escape") {
      resetForm();
    }
  };

  return (
    <div className="space-y-3">
      <Label>Testimonials</Label>

      {/* ── List ─────────────────────────────────────────────────────── */}
      <div className="space-y-2">
        {testimonials.map((testimonial, idx) => {
          const testimonialData = parseTestimonial(testimonial);
          return (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg bg-white hover:border-gray-300 transition-colors group"
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragEnter={() => handleDragEnter(idx)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => e.preventDefault()}
            >
              <div className="cursor-move opacity-50">
                <GripVertical className="w-4 h-4 text-gray-400" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-900">{testimonialData.parentName}</span>
                  {testimonialData.childName && (
                    <span className="text-xs text-gray-500">
                      (Parent of {testimonialData.childName}{testimonialData.childAge && `, ${testimonialData.childAge}`})
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < testimonialData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-700 line-clamp-2">
                  {testimonialData.review}
                </p>
              </div>
              
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEdit(idx)}
                  className="h-8 w-8 p-0 text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                >
                  <Edit className="w-3 h-3" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemove(idx)}
                  className="h-8 w-8 p-0 text-gray-400 hover:text-red-600 hover:bg-red-50"
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {testimonials.length === 0 && (
        <p className="text-xs text-gray-400">No testimonials added yet.</p>
      )}

      {/* ── Add Testimonial Button ─────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setShowPopup(true);
            setTestimonialError("");
            setIsEditMode(false);
            setEditingIndex(null);
            setParentName("");
            setChildName("");
            setChildAge("");
            setRating(5);
            setReview("");
          }}
          className="h-8 px-3"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add Testimonial
        </Button>
      </div>

      <p className="text-xs text-gray-400">
        Drag testimonials to reorder. Each testimonial includes parent name, child info, rating, and review.
      </p>

      {/* ── Popup ──────────────────────────────────────────────────── */}
      {showPopup && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={resetForm}
          />

          {/* Popup card */}
          <div
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-96 bg-white border border-gray-200 rounded-xl shadow-xl p-4 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-semibold text-gray-700">
              {isEditMode ? "Edit Testimonial" : "Add Testimonial"}
            </p>

            {/* Parent Name */}
            <div className="space-y-2">
              <Label htmlFor="parentName" className="text-sm">Parent Name *</Label>
              <Input
                id="parentName"
                value={parentName}
                onChange={(e) => {
                  setParentName(e.target.value);
                  setTestimonialError("");
                }}
                placeholder="Enter parent's name"
                className={testimonialError && !parentName.trim() ? "border-red-500" : ""}
              />
            </div>

            {/* Child Name */}
            <div className="space-y-2">
              <Label htmlFor="childName" className="text-sm">Child Name</Label>
              <Input
                id="childName"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="Enter child's name (optional)"
              />
            </div>

            {/* Child Age */}
            <div className="space-y-2">
              <Label htmlFor="childAge" className="text-sm">Child Age</Label>
              <Input
                id="childAge"
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                placeholder="Enter child's age (optional)"
              />
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <Label className="text-sm">Rating</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review */}
            <div className="space-y-2">
              <Label htmlFor="review" className="text-sm">Review *</Label>
              <textarea
                id="review"
                value={review}
                onChange={(e) => {
                  setReview(e.target.value);
                  setTestimonialError("");
                }}
                onKeyDown={handlePopupKeyDown}
                placeholder="Enter detailed review"
                rows={4}
                className={`w-full resize-none ${testimonialError && !review.trim() ? "border-red-500" : ""}`}
              />
            </div>

            {testimonialError && (
              <p className="text-xs text-red-500">{testimonialError}</p>
            )}

            {/* Action buttons */}
            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleAdd}
                className="flex-1"
              >
                {isEditMode ? "Update Testimonial" : "Add Testimonial"}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
