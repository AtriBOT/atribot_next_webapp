import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderOpen, FileText, CheckCircle, Clock } from "lucide-react";
import { getProjects, getProjectCategories } from "./_actions";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function ProjectsDashboardPage() {
  const [projectsRes, categoriesRes] = await Promise.all([
    getProjects(),
    getProjectCategories()
  ]);

  const projects = projectsRes.success ? projectsRes.data || [] : [];
  const categories = categoriesRes.success ? categoriesRes.data || [] : [];

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: FolderOpen,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Published",
      value: projects.filter(p => p.published).length,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Drafts",
      value: projects.filter(p => !p.published).length,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
    },
    {
      title: "Categories",
      value: categories.length,
      icon: FileText,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects Dashboard</h1>
          <p className="text-sm text-gray-500">Manage your project showcases and portfolios</p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/projects/categories">
            <Button variant="outline">Manage Categories</Button>
          </Link>
          <Link href="/dashboard/projects/posts/new">
            <Button className="bg-blue-600 hover:bg-blue-700">New Project</Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">{stat.title}</CardTitle>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Link href="/dashboard/projects/posts/new" className="block">
              <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
                <PlusIcon className="h-6 w-6" />
                <span>Add Project</span>
              </Button>
            </Link>
            <Link href="/dashboard/projects/posts" className="block">
              <Button variant="outline" className="w-full h-24 flex flex-col gap-2">
                <FolderOpen className="h-6 w-6" />
                <span>View All</span>
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.slice(0, 5).map((project) => (
                <div key={project.id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-sm">{project.title}</p>
                    <p className="text-xs text-gray-500">{new Date(project.createdAt).toLocaleDateString()}</p>
                  </div>
                  <Link href={`/dashboard/projects/posts/edit/${project.id}`}>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </Link>
                </div>
              ))}
              {projects.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No projects yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PlusIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
