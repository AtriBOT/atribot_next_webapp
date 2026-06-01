import { getPublishedTutorials } from "../../(editor)/dashboard/tutorials/_actions";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function LatestTutorials() {
  const tutorialsResult = await getPublishedTutorials();
  const latestTutorials = (tutorialsResult.success && tutorialsResult.data) 
    ? tutorialsResult.data.slice(0, 3) 
    : [];

  if (latestTutorials.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest <span className="text-teal-600">Tutorials</span>
            </h2>
            <p className="text-lg text-gray-600">
              Dive into our latest technical guides and project walkthroughs to build your next big idea.
            </p>
          </div>
          <Link href="/tutorials">
            <Button variant="tealOutline" className="hidden md:flex items-center gap-2">
              Browse All Tutorials <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestTutorials.map((tutorial) => (
            <div key={tutorial.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="aspect-video relative overflow-hidden bg-gray-50">
                {tutorial.featuredImage ? (
                  <Image
                    src={tutorial.featuredImage}
                    alt={tutorial.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-50 flex items-center justify-center text-blue-200">
                    <BookOpen className="w-12 h-12" />
                  </div>
                )}
                {tutorial.categoryName && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      {tutorial.categoryName}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(tutorial.createdAt).toLocaleDateString()}
                  </div>
                  {tutorial.author?.displayName && (
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {tutorial.author.displayName}
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                  {tutorial.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-grow">
                  {tutorial.excerpt || "Learn step-by-step how to build this project with detailed instructions and code explanations."}
                </p>

                <Link href={`/tutorials/${tutorial.categorySlug}/${tutorial.slug}`} className="mt-auto">
                  <Button variant="teal" className="w-full">
                    Read Tutorial
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/tutorials">
            <Button variant="tealOutline" className="w-full flex items-center justify-center gap-2">
              Browse All Tutorials <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
