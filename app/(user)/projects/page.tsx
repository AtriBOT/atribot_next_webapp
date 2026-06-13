import { getProjectCategories, getPublishedProjects } from "../../(editor)/dashboard/projects/_actions";
import Link from "next/link";
import { ArrowRight, FolderOpen, Clock, Tag, LayoutGrid, Cpu, Rocket, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default async function ProjectsRootPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeCategory } = await searchParams;
  const categoriesResult = await getProjectCategories();
  const categories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Rocket className="w-4 h-4" />
          Project Showcase
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Incredible <span className="text-orange-600">Projects</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Discover our collection of advanced electronics and robotics projects with full documentation and code.
        </p>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-4 overflow-x-auto pb-12 no-scrollbar justify-start md:justify-center">
        <Link href="/projects" scroll={false}>
          <Button variant={!activeCategory ? "orange" : "orangeOutline"} className="rounded-2xl px-8">All</Button>
        </Link>
        {categories.map((cat) => (
          <Link key={cat.id} href={`/projects?category=${cat.slug}`} scroll={false}>
            <Button variant={activeCategory === cat.slug ? "orange" : "orangeOutline"} className="rounded-2xl px-6">
              {cat.name}
            </Button>
          </Link>
        ))}
      </div>

      {/* Content Grid with Suspense */}
      <Suspense key={activeCategory} fallback={<GridSkeleton />}>
        <ProjectsGrid activeCategory={activeCategory} />
      </Suspense>
    </div>
  );
}

async function ProjectsGrid({ activeCategory }: { activeCategory?: string }) {
  const projectsResult = await getPublishedProjects();
  let allProjects = (projectsResult.success && projectsResult.data) ? projectsResult.data : [];

  if (activeCategory) {
    allProjects = allProjects.filter(proj => proj.categorySlug === activeCategory);
  }

  if (allProjects.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
        <p className="text-gray-500">We're working on bringing you new content. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {allProjects.map((project) => (
        <Link 
          key={project.id} 
          href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}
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
            {project.categoryName && (
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-white/95 backdrop-blur-md text-orange-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit">
                  {project.categoryName}
                </span>
              </div>
            )}
          </div>

          <div className="p-6 flex flex-col flex-grow">
            <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
              {(project as any).author?.displayName && (
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {(project as any).author.displayName}
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
              {project.title}
            </h3>

            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
              {project.excerpt || "Check out this amazing project with detailed documentation and source code."}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col h-[480px]">
          <Skeleton className="aspect-video w-full" />
          <div className="p-6 space-y-4 flex flex-col flex-grow">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-24 w-full" />
            <div className="mt-auto">
              <Skeleton className="h-12 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
