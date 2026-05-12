"use client";

import { Kit } from "@/app/(user)/kits/index";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";

interface KitPopupProps {
  kit: Kit | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function KitPopup({ kit, open, onOpenChange }: KitPopupProps) {
  const router = useRouter();

  if (!kit) return null;

  const handleViewKit = () => {
    window.open(`/kits/${kit.slug}`, '_blank');
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const limitWords = (text: string, wordLimit: number) => {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    if (words.length <= wordLimit) {
      return text;
    }
    return words.slice(0, wordLimit).join(' ') + '...';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden">
        <DialogTitle className="sr-only">
          {kit.name} Kit Details
        </DialogTitle>
        {/* Header with close button */}
        <div className="relative">
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/90 hover:bg-white p-2 shadow-md transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          
          {/* Kit Image */}
          <div className="aspect-video overflow-hidden bg-gray-100">
            <img
              src={kit.images[0] || "https://ik.imagekit.io/Atribot/placeholder.png"}
              alt={kit.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {kit.name}
          </h2>

          {/* Description (10 words) */}
          <p className="text-sm text-gray-600 mb-3">
            {limitWords(kit.description, 10)}
          </p>

          {/* Price */}
          <div className="mb-4">
            {kit.offerPrice && kit.offerPrice < kit.price ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(kit.offerPrice)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(kit.price)}
                </span>
                <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">
                  {Math.round(((kit.price - kit.offerPrice) / kit.price) * 100)}% OFF
                </span>
              </div>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(kit.price)}
              </span>
            )}
          </div>
          <Button 
              onClick={handleViewKit}
              className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
              variant="outline"
            >
              <ExternalLink className="w-4 h-4 mr-2" /> View Complete Kit Details
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
