"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  Package, 
  Users, 
  MessageSquare,
  ArrowUpRight,
  TrendingUp,
  BookOpen,
  Rocket,
  Cpu,
  Loader2
} from "lucide-react";
import { getDashboardStats, getAllTutorials } from "./_actions";
import { toast } from "sonner";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const [statsData, setStatsData] = useState<any>(null);
  const [recentItems, setRecentItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [statsRes, itemsRes] = await Promise.all([
        getDashboardStats(),
        getAllTutorials()
      ]);

      if (statsRes.success) setStatsData(statsRes.data);
      if (itemsRes.success) setRecentItems(itemsRes.data?.slice(0, 5) || []);
      
      setLoading(false);
    }
    fetchData();
  }, []);

  const stats = [
    {
      name: "Tutorials",
      value: statsData?.tutorials || "0",
      icon: BookOpen,
      color: "bg-blue-500",
      href: "/admin/tutorials"
    },
    {
      name: "Projects",
      value: statsData?.projects || "0",
      icon: Rocket,
      color: "bg-purple-500",
      href: "/admin/projects"
    },
    {
      name: "Components",
      value: statsData?.components || "0",
      icon: Cpu,
      color: "bg-green-500",
      href: "/admin/components"
    },
    {
      name: "Total Users",
      value: statsData?.users || "0",
      icon: Users,
      color: "bg-orange-500",
      href: "/admin/users"
    },
  ];

  const quickActions = [
    { name: "New Tutorial", href: "/dashboard/tutorials/posts/new", description: "Create a tutorial" },
    { name: "New Project", href: "/dashboard/projects/posts/new", description: "Add a project" },
    { name: "Add Kit", href: "/admin/store/new", description: "List a new kit" },
    { name: "View Inquiries", href: "/admin/contact", description: "Check messages" },
  ];

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening with your platform.</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                href={action.href}
                className="flex items-center gap-3 p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <ArrowUpRight className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{action.name}</p>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Content */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentItems.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No recent content</p>
              ) : (
                recentItems.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.author?.displayName || "Admin"}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(item.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      item.published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {item.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                ))
              )}
            </div>
            <div className="mt-4 text-center">
              <Link href="/admin/tutorials">
                <Button variant="ghost" size="sm" className="text-blue-600">View All Content</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick Help / Info */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h4 className="font-semibold text-blue-900 mb-1">Admin Access</h4>
              <p className="text-sm text-blue-800">
                As an admin, you can view and manage all content created by any author on the platform.
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
              <h4 className="font-semibold text-purple-900 mb-1">Editor Role</h4>
              <p className="text-sm text-purple-800">
                Editors can only see and manage their own content in their dashboard.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
