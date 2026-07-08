"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, Award } from "lucide-react";

interface Badge {
  id: number;
  name: string;
  description: string;
  image?: string;
  type: string;
  requirementType: string;
  requirementValue: number;
  courseId?: number;
  order: number;
  createdAt: string;
  updatedAt: string;
  earned: boolean;
  userBadge?: {
    id: number;
    badgeId: number;
    userId: number;
    projectSubmissionId?: number;
    earnedAt: string;
  } | null;
}

export default function Achievements() {
  const [badges, setBadges] = useState<Badge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [hasAnySubmissions, setHasAnySubmissions] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [badgesRes, submissionsRes] = await Promise.all([
          fetch("/api/user-badges"),
          fetch("/api/project-submissions"),
        ]);

        if (badgesRes.ok) {
          const badgesData = await badgesRes.json();
          setBadges(badgesData);
        }

        if (submissionsRes.ok) {
          const submissionsData = await submissionsRes.json();
          setHasAnySubmissions(submissionsData.length > 0);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const getRequirementText = (badge: Badge) => {
    switch (badge.requirementType) {
      case "project_count":
        return `Submit ${badge.requirementValue} project${badge.requirementValue > 1 ? 's' : ''}`;
      case "approved_projects":
        return `Get ${badge.requirementValue} project${badge.requirementValue > 1 ? 's' : ''} approved`;
      default:
        return "Complete the requirement";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Achievements</h1>
          <p className="text-gray-600">All your earned and upcoming badges!</p>
        </div>
        {!hasAnySubmissions && (
          <Link href="/student/projects">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Submit Project to Earn Badges
            </Button>
          </Link>
        )}
      </div>

      {badges.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div key={badge.id} onClick={() => setSelectedBadge(badge)}>
              <Card
                className={`rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 ${
                  badge.earned
                    ? "border-2 border-blue-500 shadow-blue-200"
                    : "grayscale opacity-50"
                }`}
              >
                <CardContent className="p-6 flex flex-col items-center space-y-3">
                  <div
                    className={`p-4 rounded-full ${
                      badge.earned
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Award size={40} />
                  </div>
                  <h3 className="font-bold text-gray-800 text-center">{badge.name}</h3>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
          <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
            <Award className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">No Badges Yet</h2>
          <p className="text-gray-600 max-w-md">
            Submit projects to earn badges and track your achievements!
          </p>
          <Link href="/student/projects">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Submit Your First Project
            </Button>
          </Link>
        </div>
      )}

      <Dialog open={!!selectedBadge} onOpenChange={() => setSelectedBadge(null)}>
        {selectedBadge && (
          <DialogContent className="sm:max-w-md rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-xl text-center">{selectedBadge.name}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center space-y-4 py-4">
              <div
                className={`p-8 rounded-full ${
                  selectedBadge.earned
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <Award size={80} />
              </div>
              <div className="text-center space-y-2">
                <p className="text-gray-700">{selectedBadge.description}</p>
                <p className="text-sm text-gray-500">
                  Requirement: {getRequirementText(selectedBadge)}
                </p>
                {selectedBadge.earned && selectedBadge.userBadge?.earnedAt && (
                  <p className="text-xs text-green-600">
                    Earned on {new Date(selectedBadge.userBadge.earnedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
