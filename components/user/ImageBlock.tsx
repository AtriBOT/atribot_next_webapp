"use client";

import { useState } from "react";
import { Maximize2, ExternalLink, Download, X, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";

interface ImageBlockProps {
  title?: string;
  src: string;
  alt?: string;
}

export default function ImageBlock({ title, src, alt }: ImageBlockProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleDownload = async () => {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = title || "circuit-diagram.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("Image download started");
    } catch (err) {
      // Fallback for CORS or other issues
      const a = document.createElement("a");
      a.href = src;
      a.target = "_blank";
      a.download = title || "circuit-diagram.png";
      a.click();
    }
  };

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm my-8 group">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-gray-50/50 border-b border-gray-100">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <ImageIcon className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="text-sm font-bold text-gray-700 truncate">
            {title || "Circuit Diagram"}
          </span>
        </div>
        
        <div className="flex items-center gap-1">
          <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
                title="Full screen"
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent 
              className="max-w-screen h-screen w-screen p-0 overflow-hidden border-none bg-black/95 backdrop-blur-md sm:max-w-none sm:rounded-none flex items-center justify-center"
              showCloseButton={false}
            >
              <DialogTitle className="sr-only">
                {title || "Circuit Diagram Full View"}
              </DialogTitle>
              <DialogDescription className="sr-only">
                High resolution view of the circuit diagram.
              </DialogDescription>
              <div className="relative w-full h-full flex items-center justify-center p-4 md:p-12">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-6 right-6 h-12 w-12 text-white/50 hover:text-white hover:bg-white/10 rounded-full z-50 transition-all"
                  onClick={() => setIsFullscreen(false)}
                >
                  <X className="h-8 w-8" />
                </Button>
                <img
                  src={src}
                  alt={alt || title || "Full screen preview"}
                  className="max-w-full max-h-full object-contain shadow-2xl animate-in  duration-300"
                />
              </div>
            </DialogContent>
          </Dialog>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
            asChild
            title="Open in new tab"
          >
            <a href={src} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
            onClick={handleDownload}
            title="Download image"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Image Area */}
      <div 
        className="relative overflow-hidden rounded-b-2xl bg-white"
        onClick={() => setIsFullscreen(true)}
      >
        <img
          src={src}
          alt={alt || title || "Circuit Diagram"}
          className="w-full h-auto transition-transform duration-500"
        />
      </div>
    </div>
  );
}
