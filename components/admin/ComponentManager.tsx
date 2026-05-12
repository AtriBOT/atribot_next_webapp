"use client";

import { useState, useRef, useCallback } from "react";
import { X, GripVertical, Plus, Link as LinkIcon, Upload, Edit } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Component {
  name: string;
  image: string;
}

interface ComponentManagerProps {
  components: Component[];
  onChange: (components: Component[]) => void;
}

// Helper function to safely parse component data
const parseComponent = (component: any) => {
  if (typeof component === 'string') {
    try {
      const parsed = JSON.parse(component);
      
      // Ensure the parsed object has the correct structure
      if (parsed && typeof parsed === 'object' && 'name' in parsed) {
        return {
          name: String(parsed.name || ''),
          image: String(parsed.image || '')
        };
      }
      
      // Handle case where the name property itself contains JSON
      if (parsed && typeof parsed === 'object' && parsed.name && typeof parsed.name === 'string') {
        if (parsed.name.startsWith('{')) {
          try {
            const nameParsed = JSON.parse(parsed.name);
            if (nameParsed && typeof nameParsed === 'object') {
              return {
                name: String(nameParsed.name || parsed.name),
                image: String(nameParsed.image || parsed.image || '')
              };
            }
          } catch {
            // Keep original name if parsing fails
          }
        }
      }
      
      return parsed;
    } catch {
      // If parsing fails, treat the string as the component name
      return { name: component, image: '' };
    }
  }
  
  // Handle case where component is already an object
  if (component && typeof component === 'object') {
    return {
      name: String(component.name || ''),
      image: String(component.image || '')
    };
  }
  
  // Handle any other case
  return { name: String(component || ''), image: '' };
};

export function ComponentManager({ components, onChange }: ComponentManagerProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [imageInput, setImageInput] = useState("");
  const [nameError, setNameError] = useState("");
  const [imageError, setImageError] = useState("");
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
    const updated = [...components];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    onChange(updated);
    dragIndex.current = null;
    dragOverIndex.current = null;
  };

  // ─── Remove component ───────────────────────────────────────────────────
  const handleRemove = (index: number) => {
    const updated = components.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ─── Add component ─────────────────────────────────────────────────────
  const handleAdd = () => {
    setNameError("");
    setImageError("");

    if (!nameInput.trim()) {
      setNameError("Component name is required");
      return;
    }

    if (!imageInput.trim()) {
      setImageError("Image URL is required");
      return;
    }

    // Basic URL validation
    try {
      new URL(imageInput);
    } catch {
      setImageError("Please enter a valid URL");
      return;
    }

    const newComponent: Component = {
      name: nameInput.trim(),
      image: imageInput.trim(),
    };

    let updated;
    if (isEditMode && editingIndex !== null) {
      // Update existing component
      updated = [...components];
      updated[editingIndex] = newComponent;
    } else {
      // Add new component
      updated = [...components, newComponent];
    }
    
    onChange(updated);

    // Reset form
    resetForm();
  };

  // ─── Edit component ─────────────────────────────────────────────────────
  const handleEdit = (index: number) => {
    const component = parseComponent(components[index]);
    console.log('Parsed component for edit:', component); // Debug log
    setNameInput(component.name || '');
    setImageInput(component.image || '');
    setIsEditMode(true);
    setEditingIndex(index);
    setShowPopup(true);
    setNameError("");
    setImageError("");
  };

  // ─── Reset form ───────────────────────────────────────────────────────
  const resetForm = () => {
    setNameInput("");
    setImageInput("");
    setShowPopup(false);
    setIsEditMode(false);
    setEditingIndex(null);
    setNameError("");
    setImageError("");
  };

  // ─── Popup handlers ─────────────────────────────────────────────────────
  const handlePopupKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
    if (e.key === "Escape") {
      resetForm();
    }
  };

  const handleAddUrl = () => {
    handleAdd();
  };

  return (
    <div className="space-y-3">
      <Label>Components</Label>

      {/* ── Grid ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3">
        {/* Existing component tiles */}
        {components.map((component, idx) => {
          const parsedComponent = parseComponent(component);
          return (
            <div
              key={`${parsedComponent.name}-${idx}`}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragEnter={() => handleDragEnter(idx)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => e.preventDefault()}
              className="relative group w-24 h-24 rounded-lg border-2 border-gray-200 bg-gray-50 overflow-hidden cursor-grab active:cursor-grabbing select-none transition-shadow hover:shadow-md hover:border-blue-400"
              title="Drag to reorder"
            >
              {/* Component image preview */}
              {parsedComponent.image ? (
                <img
                  src={parsedComponent.image}
                  alt={parsedComponent.name}
                  className="w-full h-full object-cover pointer-events-none"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='9'%3ENo image%3C/text%3E%3C/svg%3E";
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-100">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}

              {/* Drag handle overlay (top-left) */}
              <div className="absolute top-1 left-1 text-white drop-shadow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <GripVertical className="w-4 h-4" />
              </div>

              {/* Component name badge */}
              <div className="absolute bottom-0 left-0 right-0 bg-blue-600/80 text-white text-[9px] text-center py-0.5 font-semibold uppercase tracking-wide pointer-events-none truncate px-1">
                {parsedComponent.name || 'Component'}
              </div>

              {/* Edit button */}
              <button
                type="button"
                onClick={() => handleEdit(idx)}
                className="absolute top-1 right-6 w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-600"
                title="Edit component"
              >
                <Edit className="w-3 h-3" />
              </button>

              {/* Remove button */}
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                title="Remove component"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}

        {/* ── Add Component Button ─────────────────────────────────────────── */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowPopup(true);
              setNameError("");
              setImageError("");
              setIsEditMode(false);
              setEditingIndex(null);
              setNameInput("");
              setImageInput("");
            }}
            className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50 flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-blue-500 transition-all"
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs font-medium leading-tight text-center">
              add component
            </span>
          </button>

          {/* ── Popup ──────────────────────────────────────────────────── */}
          {showPopup && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => {
                  resetForm();
                }}
              />

              {/* Popup card */}
              <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-80 bg-white border border-gray-200 rounded-xl shadow-xl p-4 space-y-4"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-sm font-semibold text-gray-700">
                  {isEditMode ? "Edit Component" : "Add Component"}
                </p>

                {/* Component name input */}
                <div className="space-y-2">
                  <Label htmlFor="componentName" className="text-sm">Component Name</Label>
                  <Input
                    id="componentName"
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      setNameError("");
                    }}
                    onKeyDown={handlePopupKeyDown}
                    placeholder="Enter component name"
                    className={nameError ? "border-red-500" : ""}
                  />
                  {nameError && (
                    <p className="text-xs text-red-500">{nameError}</p>
                  )}
                </div>

                {/* Image URL input */}
                <div className="space-y-2">
                  <Label htmlFor="componentImage" className="text-sm">Image URL</Label>
                  <div className="relative">
                    <LinkIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                    <Input
                      id="componentImage"
                      value={imageInput}
                      onChange={(e) => {
                        setImageInput(e.target.value);
                        setImageError("");
                      }}
                      onKeyDown={handlePopupKeyDown}
                      placeholder="Enter image URL"
                      className={`pl-7 ${imageError ? "border-red-500" : ""}`}
                    />
                  </div>
                  {imageError && (
                    <p className="text-xs text-red-500">{imageError}</p>
                  )}
                </div>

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
                    {isEditMode ? "Update Component" : "Add Component"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {components.length === 0 && (
        <p className="text-xs text-red-500">No components added yet.</p>
      )}
      <p className="text-xs text-gray-400">
        Drag components to reorder. Each component should have a name and image.
      </p>
    </div>
  );
}
