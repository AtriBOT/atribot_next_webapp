import Link from "next/link";
import { Cpu, Wrench, Monitor, ArrowRight } from "lucide-react";

const sections = [
  {
    title: "Components",
    description: "Manage electronic components for posts tables",
    icon: Cpu,
    href: "/dashboard/posts-tables/components",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Tools",
    description: "Manage tools and equipment for posts tables",
    icon: Wrench,
    href: "/dashboard/posts-tables/tools",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    title: "Software",
    description: "Manage software and resources for posts tables",
    icon: Monitor,
    href: "/dashboard/posts-tables/software",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

export default function PostsTablesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Posts Tables</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage the data for components, tools, and software tables used in your posts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className="group block rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-200"
          >
            <div className={`inline-flex items-center justify-center rounded-lg ${section.bgColor} p-3 mb-4`}>
              <section.icon className={`h-6 w-6 ${section.color}`} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {section.title}
            </h3>
            <p className="mt-2 text-sm text-gray-500">{section.description}</p>
            <div className="mt-4 flex items-center text-sm font-medium text-blue-600">
              Manage items
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
