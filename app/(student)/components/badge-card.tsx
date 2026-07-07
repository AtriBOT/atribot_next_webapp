
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/lib/demo-data";
import * as Icons from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface BadgeCardProps {
  badge: Badge;
}

export default function BadgeCard({ badge }: BadgeCardProps) {
  const [open, setOpen] = useState(false);
  const IconComponent = (Icons as any)[
    badge.icon.charAt(0).toUpperCase() + badge.icon.slice(1)
  ] || Icons.Star;

  return (
    <>
      <Card
        className={`rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
          badge.isUnlocked
            ? "border-2 border-blue-500 shadow-blue-200"
            : "grayscale opacity-50"
        }`}
        onClick={() => setOpen(true)}
      >
        <CardContent className="p-6 flex flex-col items-center space-y-3">
          <div
            className={`p-4 rounded-full ${
              badge.isUnlocked
                ? "bg-blue-100 text-blue-600"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            <IconComponent size={40} />
          </div>
          <h3 className="font-bold text-gray-800 text-center">{badge.name}</h3>
        </CardContent>
      </Card>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-xl">
          <DialogHeader>
            <DialogTitle className="text-xl text-center">{badge.name}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-4 py-4">
            <div
              className={`p-8 rounded-full ${
                badge.isUnlocked
                  ? "bg-blue-100 text-blue-600"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              <IconComponent size={80} />
            </div>
            <div className="text-center space-y-2">
              <p className="text-gray-700">{badge.description}</p>
              <p className="text-sm text-gray-500">
                Requirement: {badge.unlockRequirement}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
