import { getCategoryBySlug, getTutorialsByCategory } from "../../../(editor)/dashboard/tutorials/_actions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, LayoutGrid, ArrowLeft, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function TutorialCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categoryResult = await getCategoryBySlug(resolvedParams.category);

  if (!categoryResult.success || !categoryResult.data) {
    notFound();
  }

  const category = categoryResult.data;
  const tutorialsResult = await getTutorialsByCategory(category.id);
  const tutorials = (tutorialsResult.success && tutorialsResult.data) ? tutorialsResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">

      {/* Academy Style Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Lightbulb className="w-4 h-4" />
          Tutorial Category
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          {category.name} <span className="text-teal-600">Guides</span>
        </h1>
        {category.description && (
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {category.description}
          </p>
        )}
      </div>

      {tutorials && tutorials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutorials.map((tutorial) => (
            <div key={tutorial.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="aspect-video relative overflow-hidden bg-gray-50">
                {tutorial.featuredImage ? (
                  <Image
                    src={tutorial.featuredImage}
                    alt={tutorial.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-teal-50 flex items-center justify-center text-teal-200">
                    <BookOpen className="w-12 h-12" />
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/95 backdrop-blur-md text-teal-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                    {category.name}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(tutorial.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2 leading-snug">
                  {tutorial.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1 leading-relaxed">
                  {tutorial.excerpt || "Learn how to build and program this project with our step-by-step guide."}
                </p>

                <Link href={`/tutorials/${category.slug}/${tutorial.slug}`} className="mt-auto">
                  <Button variant="teal" className="w-full">
                    Read More
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No tutorials found</h3>
          <p className="text-gray-500">We're working on bringing you new content. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
