import { getPublishedProjectsByCategory } from "../../(editor)/dashboard/projects/_actions";
import Link from "next/link";
import { ArrowRight, FolderOpen, Clock, User, Crown, CheckCircle2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const categoryColors = [
  { bg: "from-blue-50 to-indigo-50", accent: "text-blue-600", badge: "bg-blue-600", border: "border-blue-100" },
  { bg: "from-green-50 to-emerald-50", accent: "text-green-600", badge: "bg-green-600", border: "border-green-100" },
  { bg: "from-purple-50 to-violet-50", accent: "text-purple-600", badge: "bg-purple-600", border: "border-purple-100" },
  { bg: "from-rose-50 to-pink-50", accent: "text-rose-600", badge: "bg-rose-600", border: "border-rose-100" },
  { bg: "from-cyan-50 to-teal-50", accent: "text-cyan-600", badge: "bg-cyan-600", border: "border-cyan-100" },
  { bg: "from-amber-50 to-yellow-50", accent: "text-amber-600", badge: "bg-amber-600", border: "border-amber-100" },
];

function ProjectCard({ project, colors }: { project: any; colors: any }) {
  return (
    <Link
      href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}
      className={`group bg-white rounded-2xl border ${colors.border} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full`}
    >
      <div className="aspect-video relative overflow-hidden bg-gray-50">
        {project.featuredImage ? (
          <Image
            src={project.featuredImage}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-orange-50 flex items-center justify-center text-orange-200">
            <FolderOpen className="w-12 h-12" />
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          {project.isPaid ? (
            <Badge className="bg-purple-600 hover:bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 shadow-lg">
              <Crown className="mr-1 h-3 w-3" /> ₹{Number(project.price || 0).toLocaleString()}
            </Badge>
          ) : (
            <Badge className="bg-green-600 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 shadow-lg">
              <CheckCircle2 className="mr-1 h-3 w-3" /> Free
            </Badge>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-3 text-[11px] text-gray-400 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
          {project.author?.displayName && (
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span className="truncate">{project.author.displayName}</span>
            </div>
          )}
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors line-clamp-2 leading-snug">
          {project.title}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-grow mb-4">
          {project.excerpt || "Build this project with our detailed guide."}
        </p>

        <div className={`flex items-center ${colors.accent} text-xs font-bold group-hover:gap-2 transition-all gap-1.5`}>
          <span>Read More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}

export default async function CategoryProjects() {
  const result = await getPublishedProjectsByCategory();
  const grouped = (result.success && result.data) ? result.data : [];

  if (grouped.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            <Layers className="w-4 h-4" /> Explore by Topic
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Projects by <span className="text-orange-600">Category</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Browse our complete collection of projects organized by category. Find the perfect project that matches your interests and skill level.
          </p>
        </div>

        {grouped.map((group, groupIndex) => {
          const colors = categoryColors[groupIndex % categoryColors.length];
          const maxVisible = 3;
          const hasMore = group.projects.length > maxVisible;
          const visibleProjects = group.projects.slice(0, maxVisible);
          const categorySlug = group.category?.slug || 'uncategorized';

          return (
            <div
              key={group.slug}
              className={`relative rounded-3xl p-8 md:p-10 bg-gradient-to-br ${colors.bg} border ${colors.border}`}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <Badge className={`${colors.badge} hover:${colors.badge} text-white mb-4 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md`}>
                    <Layers className="mr-1.5 h-3.5 w-3.5" />
                    {group.category?.name || 'Uncategorized'}
                  </Badge>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">
                    {group.category?.name || 'Uncategorized'} Projects
                  </h3>
                  <p className="text-gray-600 max-w-2xl">
                    {group.category?.description || `Explore all ${group.projects.length} projects in the ${group.category?.name || 'Uncategorized'} category.`}
                  </p>
                </div>
                <Link href={`/projects/${categorySlug}`}>
                  <Button variant="orangeOutline" className="h-11 px-6 rounded-xl whitespace-nowrap">
                    View All {group.projects.length} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} colors={colors} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-8 text-center">
                  <Link href={`/projects/${categorySlug}`}>
                    <Button variant="orange" size="lg" className="h-12 px-10 rounded-2xl">
                      See All {group.projects.length} Projects in {group.category?.name} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
