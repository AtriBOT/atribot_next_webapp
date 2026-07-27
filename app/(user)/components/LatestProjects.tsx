import { getPublishedProjects } from "../../(editor)/dashboard/projects/_actions";
import Link from "next/link";
import { ArrowRight, FolderOpen, Clock, User, Crown, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default async function LatestProjects() {
  const projectsResult = await getPublishedProjects();
  const latestProjects = (projectsResult.success && projectsResult.data) 
    ? projectsResult.data.slice(0, 3) 
    : [];

  if (latestProjects.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured <span className="text-orange-600">Projects</span>
            </h2>
            <p className="text-lg text-gray-600">
              Discover amazing things built by our community. From smart home gadgets to autonomous robots.
            </p>
          </div>
          <Link href="/projects">
            <Button variant="orangeOutline" className="hidden md:flex items-center gap-2">
              Explore All Projects <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestProjects.map((project) => (
            <Link 
              key={project.id} 
              href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full"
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
                {project.categoryName && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-md text-orange-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      {project.categoryName}
                    </span>
                  </div>
                )}
                {project.isPaid ? (
                  <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                    <Badge className="bg-purple-600 hover:bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-lg">
                      <Crown className="mr-1 h-3 w-3" /> Premium
                    </Badge>
                    <span className="bg-white/95 backdrop-blur-md text-purple-700 text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
                      ₹{Number(project.price || 0).toLocaleString()}
                    </span>
                  </div>
                ) : (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-600 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-lg">
                        <CheckCircle2 className="mr-1 h-3 w-3" /> Free
                      </Badge>
                    </div>
                  )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(project.createdAt).toLocaleDateString()}
                  </div>
                  {project.author?.displayName && (
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {project.author.displayName}
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                  {project.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
                  {project.excerpt || "Discover how to build this amazing project with our step-by-step guide and technical documentation."}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/projects">
            <Button variant="orangeOutline" className="w-full flex items-center justify-center gap-2">
              Explore All Projects <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
