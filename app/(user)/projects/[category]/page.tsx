import { getCategoryBySlug } from "../../../(editor)/dashboard/tutorials/_actions";
import { getProjectsByCategory } from "../../../(editor)/dashboard/projects/_actions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, FolderOpen, Clock, LayoutGrid, ArrowLeft, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function ProjectCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categoryResult = await getCategoryBySlug(resolvedParams.category);

  if (!categoryResult.success || !categoryResult.data) {
    notFound();
  }

  const category = categoryResult.data;
  const projectsResult = await getProjectsByCategory(category.id);
  const projects = (projectsResult.success && projectsResult.data) ? projectsResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Rocket className="w-4 h-4" />
          project Category
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          {category.name} <span className="text-orange-600">Projects</span>
        </h1>
        {category.description && (
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {category.description}
          </p>
        )}
      </div>

      {projects && projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-50">
                {project.featuredImage ? (
                  <Image
                    src={project.featuredImage}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-orange-50 flex items-center justify-center text-orange-200">
                    <FolderOpen className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/95 backdrop-blur-md text-orange-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                    {category.name}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                  {project.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-grow leading-relaxed">
                  {project.excerpt || "Check out this amazing project with detailed documentation and source code."}
                </p>

                <Link href={`/projects/${category.slug}/${project.slug}`} className="mt-auto">
                  <Button variant="orange" className="w-full">
                    read more
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-500">We're working on bringing you new content. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
