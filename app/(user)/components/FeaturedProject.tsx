import { getFeaturedProject } from "../../(editor)/dashboard/projects/_actions";
import Link from "next/link";
import { ArrowRight, FolderOpen, Clock, User, Crown, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default async function FeaturedProject() {
  const result = await getFeaturedProject();
  const project = (result.success && result.data) ? result.data : null;

  if (!project) return null;

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-orange-50 via-white to-amber-50 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-200 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
          <Badge className="bg-orange-600 hover:bg-orange-600 text-white px-4 py-1.5 text-xs font-black uppercase tracking-widest">
            <Star className="mr-1.5 h-4 w-4 fill-current" /> Featured Project
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Link
            href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}
            className="group relative aspect-[4/3] lg:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border-4 border-white block"
          >
            {project.featuredImage ? (
              <Image
                src={project.featuredImage}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="w-full h-full bg-orange-100 flex items-center justify-center text-orange-300">
                <FolderOpen className="w-24 h-24" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute top-6 left-6 flex flex-wrap gap-2">
              {project.categoryName && (
                <span className="bg-white/95 backdrop-blur-md text-orange-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  {project.categoryName}
                </span>
              )}
              {project.isPaid ? (
                <Badge className="bg-purple-600 hover:bg-purple-600 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 shadow-lg">
                  <Crown className="mr-1 h-3.5 w-3.5" /> Premium ₹{Number(project.price || 0).toLocaleString()}
                </Badge>
              ) : (
                <Badge className="bg-green-600 hover:bg-green-600 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 shadow-lg">
                  <CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Free
                </Badge>
              )}
            </div>
          </Link>

          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </div>
              {project.author?.displayName && (
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {project.author.displayName}
                </div>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              {project.title}
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              {project.excerpt || "Discover how to build this amazing project with our step-by-step guide, detailed documentation, and complete source code."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href={`/projects/${project.categorySlug || 'uncategorized'}/${project.slug}`}>
                <Button variant="orange" size="lg" className="w-full sm:w-auto h-14 px-10 text-base rounded-2xl">
                  Start Building <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button variant="orangeOutline" size="lg" className="w-full sm:w-auto h-14 px-10 text-base rounded-2xl">
                  Browse All Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
