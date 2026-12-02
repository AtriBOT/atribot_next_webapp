"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Gamepad2,
  LayoutGrid,
  CheckCircle2,
  FileEdit,
  Loader2,
  Plus,
  FolderCog,
} from "lucide-react";
import { getSimulations, getCategories } from "./simulations/_actions";
import Link from "next/link";

export default function AdminDashboard() {
  const [simulations, setSimulations] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [sims, cats] = await Promise.all([
        getSimulations(),
        getCategories("simulation"),
      ]);

      if (Array.isArray(sims)) setSimulations(sims);
      if (cats.success && cats.data) setCategories(cats.data);

      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const publishedCount = simulations.filter((s) => s.published).length;
  const draftCount = simulations.length - publishedCount;

  const stats = [
    {
      name: "Total Simulations",
      value: simulations.length,
      icon: Gamepad2,
      color: "bg-purple-500",
      href: "/admin/simulations",
    },
    {
      name: "Published",
      value: publishedCount,
      icon: CheckCircle2,
      color: "bg-green-500",
      href: "/admin/simulations",
    },
    {
      name: "Drafts",
      value: draftCount,
      icon: FileEdit,
      color: "bg-orange-500",
      href: "/admin/simulations",
    },
    {
      name: "Categories",
      value: categories.length,
      icon: LayoutGrid,
      color: "bg-blue-500",
      href: "/admin/simulations/categories",
    },
  ];

  const quickActions = [
    {
      name: "New Simulation",
      href: "/admin/simulations/new",
      description: "Add a new interactive simulation",
    },
    {
      name: "Manage Categories",
      href: "/admin/simulations/categories",
      description: "Organize simulation categories",
    },
    {
      name: "All Simulations",
      href: "/admin/simulations",
      description: "Review, edit and publish",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Simulations Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Manage the interactive simulations that power the platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link key={stat.name} href={stat.href}>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-xl`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                href={action.href}
                className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                  {action.name === "New Simulation" ? (
                    <Plus className="h-5 w-5 text-white" />
                  ) : (
                    <FolderCog className="h-5 w-5 text-white" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{action.name}</p>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Simulations */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Simulations</CardTitle>
        </CardHeader>
        <CardContent>
          {simulations.length === 0 ? (
            <div className="text-center py-12">
              <Gamepad2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No simulations yet.</p>
              <Link
                href="/admin/simulations/new"
                className="text-blue-600 font-medium hover:underline mt-2 inline-block"
              >
                Create your first simulation
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {simulations.slice(0, 5).map((sim) => (
                <Link
                  key={sim.id}
                  href={`/admin/simulations/${sim.id}/edit`}
                  className="flex items-center justify-between py-3 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                      <Gamepad2 className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 truncate">{sim.name}</p>
                      <p className="text-xs text-gray-500 truncate">
                        {sim.category?.name || "Uncategorized"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shrink-0 ${
                      sim.published
                        ? "bg-green-50 text-green-700"
                        : "bg-orange-50 text-orange-700"
                    }`}
                  >
                    {sim.published ? "Published" : "Draft"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
