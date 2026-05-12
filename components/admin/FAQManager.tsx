"use client";

import { useState, useRef, useCallback } from "react";
import { X, GripVertical, Plus, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FAQManagerProps {
  faqs: string[];
  onChange: (faqs: string[]) => void;
}

export function FAQManager({ faqs, onChange }: FAQManagerProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [faqInput, setFaqInput] = useState("");
  const [faqError, setFaqError] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Drag state
  const dragIndex = useRef<number | null>(null);
  const dragOverIndex = useRef<number | null>(null);

  // ─── Drag & Drop handlers ────────────────────────────────────────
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
    const updated = [...faqs];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    onChange(updated);
    dragIndex.current = null;
    dragOverIndex.current = null;
  };

  // ─── Remove FAQ ───────────────────────────────────────────────────
  const handleRemove = (index: number) => {
    const updated = faqs.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ─── Add FAQ ─────────────────────────────────────────────────────
  const handleAdd = () => {
    setFaqError("");

    if (!faqInput.trim()) {
      setFaqError("FAQ is required");
      return;
    }

    const newFaq = faqInput.trim();
    let updated;
    if (isEditMode && editingIndex !== null) {
      // Update existing FAQ
      updated = [...faqs];
      updated[editingIndex] = newFaq;
    } else {
      // Add new FAQ
      updated = [...faqs, newFaq];
    }
    
    onChange(updated);

    // Reset form
    resetForm();
  };

  // ─── Edit FAQ ───────────────────────────────────────────────────────
  const handleEdit = (index: number) => {
    setFaqInput(faqs[index]);
    setIsEditMode(true);
    setEditingIndex(index);
    setShowPopup(true);
    setFaqError("");
  };

  // ─── Reset form ───────────────────────────────────────────────────
  const resetForm = () => {
    setFaqInput("");
    setShowPopup(false);
    setIsEditMode(false);
    setEditingIndex(null);
    setFaqError("");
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
      <Label>FAQs</Label>

      {/* ── List ─────────────────────────────────────────────────────── */}
      <div className="space-y-2">
        {faqs.map((faq, idx) => (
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
              <p className="text-sm text-gray-900 line-clamp-2">
                {faq}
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
        ))}
      </div>

      {faqs.length === 0 && (
        <p className="text-xs text-gray-400">No FAQs added yet.</p>
      )}

      {/* ── Add FAQ Button ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setShowPopup(true);
            setFaqError("");
            setIsEditMode(false);
            setEditingIndex(null);
            setFaqInput("");
          }}
          className="h-8 px-3"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add FAQ
        </Button>
      </div>

      <p className="text-xs text-gray-400">
        Drag FAQs to reorder. Each FAQ should be a complete question and answer.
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
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-96 bg-white border border-gray-200 rounded-xl shadow-xl p-4 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-semibold text-gray-700">
              {isEditMode ? "Edit FAQ" : "Add FAQ"}
            </p>

            {/* FAQ input */}
            <div className="space-y-2">
              <Label htmlFor="faq" className="text-sm">FAQ Question/Answer</Label>
              <textarea
                id="faq"
                value={faqInput}
                onChange={(e) => {
                  setFaqInput(e.target.value);
                  setFaqError("");
                }}
                onKeyDown={handlePopupKeyDown}
                placeholder="Enter FAQ question and answer"
                rows={4}
                className={`w-full resize-none ${faqError ? "border-red-500" : ""}`}
              />
              {faqError && (
                <p className="text-xs text-red-500">{faqError}</p>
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
                {isEditMode ? "Update FAQ" : "Add FAQ"}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
