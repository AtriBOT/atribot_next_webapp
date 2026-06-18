"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Play, Gamepad2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Simulation {
  id: number;
  name: string;
  slug: string;
  thumbnail?: string;
  url?: string;
  description?: string;
  images?: string[];
}

interface SimulationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  simulation?: Simulation | null;
}

export function SimulationModal({ open, onOpenChange, simulation }: SimulationModalProps) {
  if (!simulation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl rounded-xl border-gray-100 shadow-2xl p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{simulation.name}</DialogTitle>
        </DialogHeader>
        
        <style>{`
          /* Pulsating animation */
          @keyframes pulse {
            0% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(147, 51, 234, 0.7);
            }
            70% {
              transform: scale(1.1);
              box-shadow: 0 0 0 20px rgba(147, 51, 234, 0);
            }
            100% {
              transform: scale(1);
              box-shadow: 0 0 0 0 rgba(147, 51, 234, 0);
            }
          }
          
          .pulsate {
            animation: pulse 2s infinite;
          }
        `}</style>

        {/* Close Button */}
        <Button
          variant="ghost"
          className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm rounded-full w-10 h-10 p-0 hover:bg-white shadow-lg"
          onClick={() => onOpenChange(false)}
        >
          <X className="w-5 h-5" />
        </Button>

        {/* Simulation Display */}
        <div className="aspect-video relative overflow-hidden bg-gray-50 flex items-center justify-center group">
          {simulation.thumbnail ? (
            <Image
              src={simulation.thumbnail}
              alt={simulation.name}
              fill
              className="object-cover transition-transform duration-300"
            />
          ) : (
            <Gamepad2 className="h-24 w-24 text-gray-300" />
          )}
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
            {simulation.url ? (
              <a
                href={simulation.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTimeout(() => onOpenChange(false), 300)}
                className="bg-white rounded-full p-5 shadow-xl group-hover:scale-110 transition-transform duration-300 pulsate"
              >
                <Play className="h-10 w-10 text-purple-600 ml-1" />
              </a>
            ) : (
              <div className="bg-white rounded-full p-5 shadow-xl">
                <Play className="h-10 w-10 text-purple-600 ml-1" />
              </div>
            )}
          </div>
          
          {/* "Try Simulation" Text */}
          <div className="absolute bottom-8 left-8 right-8 text-center">
            <h2 className="text-white text-2xl font-extrabold drop-shadow-lg mb-2">
              {simulation.name}
            </h2>
            <p className="text-white text-lg font-bold drop-shadow-lg">
              Click to Try This Simulation
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
