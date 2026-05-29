import { getProjectCategories, getPublishedProjects } from "../../(editor)/dashboard/projects/_actions";
import Link from "next/link";
import { ArrowRight, FolderOpen, Clock, Tag, LayoutGrid, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function ProjectsRootPage() {
  const categoriesResult = await getProjectCategories();
  const categories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];
  
  const projectsResult = await getPublishedProjects();
  const allProjects = (projectsResult.success && projectsResult.data) ? projectsResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <FolderOpen className="w-4 h-4" />
          Project Showcase
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Incredible <span className="text-green-600">Projects</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Discover our collection of advanced electronics and robotics projects with full documentation and code.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <LayoutGrid className="w-6 h-6 text-green-600" />
            Browse by Category
          </h2>
        </div>
        
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/projects/${category.slug}`} className="group">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-100 transition-all duration-300 h-full flex flex-col items-center text-center">
                  <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-green-600 transition-all duration-300">
                    <Tag className="w-8 h-8 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">{category.name}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-6">{category.description || `Explore our collection of ${category.name} projects.`}</p>
                  <div className="mt-auto text-green-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    View Projects
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
            <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No project categories found.</p>
          </div>
        )}
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Cpu className="w-6 h-6 text-green-600" />
            Recently Added
          </h2>
        </div>

        {allProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.slice(0, 6).map((project) => {
              return (
                <div key={project.id} className="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
                  <div className="relative aspect-video overflow-hidden">
                    {project.featuredImage ? (
                      <Image
                        src={project.featuredImage}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-green-50 flex items-center justify-center">
                        <FolderOpen className="w-12 h-12 text-green-200" />
                      </div>
                    )}
                    {project.categoryName && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-md text-green-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                          {project.categoryName}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(project.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2 leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1 leading-relaxed">
                      {project.excerpt || "Check out this amazing project with detailed documentation and source code."}
                    </p>

                    <Link href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`} className="mt-auto">
                      <Button className="w-full bg-gray-50 border border-gray-300 hover:bg-green-600 text-gray-900 board hover:text-white border rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group/btn py-6 font-bold shadow-none hover:shadow-lg hover:shadow-green-200">
                        View Project
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-500">We're working on bringing you new content. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
