import { getRandomProject } from "../../(editor)/dashboard/projects/_actions";
import Link from "next/link";
import { ArrowRight, FolderOpen, Crown, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default async function FeaturedProject() {
  const result = await getRandomProject();
  const project = (result.success && result.data) ? result.data : null;

  if (!project) return null;

  return (
    <section className="relative pt-8 pb-10 md:pt-12 md:pb-16 bg-white">
      <div className="border-t-4 border-[#7c3aed] mb-6" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-8">
            <Link
              href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-gray-100 block w-full h-full"
            >
              {project.featuredImage ? (
                <Image
                  src={project.featuredImage}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-purple-50 flex items-center justify-center text-purple-200">
                  <FolderOpen className="w-24 h-24" />
                </div>
              )}

              <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                {project.categoryName && (
                  <span className="bg-white/95 backdrop-blur-sm text-purple-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {project.categoryName}
                  </span>
                )}
                {project.isPaid ? (
                  <Badge className="bg-[#7c3aed] hover:bg-[#7c3aed] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                    <Crown className="mr-1 h-3 w-3" /> Premium ₹{Number(project.price || 0).toLocaleString()}
                  </Badge>
                ) : (
                  <Badge className="bg-green-600 hover:bg-green-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                    <CheckCircle2 className="mr-1 h-3 w-3" /> Free
                  </Badge>
                )}
              </div>
            </Link>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6 py-2">
            <div className="flex flex-col gap-5">
              <div>
                <Link
                  href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}
                  className="block group"
                >
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 uppercase tracking-tight leading-[1.1] group-hover:text-[#7c3aed] transition-colors">
                    <span className="border-b-4 border-[#7c3aed] pb-1 inline-block">
                      {project.title}
                    </span>
                  </h2>
                </Link>
              </div>

              {project.author?.displayName && (
                <div className="text-lg md:text-xl text-gray-500">
                  by{" "}
                  {project.author.slug ? (
                    <Link
                      href={`/authors/${project.author.slug}`}
                      className="text-[#7c3aed] font-semibold underline decoration-[#7c3aed]/40 underline-offset-4 hover:decoration-[#7c3aed] transition-colors"
                    >
                      {project.author.displayName}
                    </Link>
                  ) : (
                    <span className="text-gray-700 font-semibold">{project.author.displayName}</span>
                  )}
                </div>
              )}

              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                {project.excerpt || "Discover how to build this amazing project with our step-by-step guide, detailed documentation, and complete source code. Perfect for curious young makers to learn robotics and electronics hands-on."}
              </p>
            </div>

            <div className="pt-2">
              <Link href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}>
                <Button
                  variant="super"
                  size="lg"
                  className="h-12 md:h-14 px-8 md:px-10 text-sm md:text-base rounded-lg shadow-md hover:shadow-lg transition-shadow uppercase tracking-wider"
                >
                  {project.isPaid ? "Get This Project" : "Start Building"} <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
