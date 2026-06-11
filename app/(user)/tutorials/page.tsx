import { getCategories, getPublishedTutorials } from "../../(editor)/dashboard/tutorials/_actions";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Tag, LayoutGrid, Cpu, Lightbulb, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default async function TutorialsRootPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeCategory } = await searchParams;
  const categoriesResult = await getCategories("tutorial");
  const categories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Lightbulb className="w-4 h-4" />
          Learning Hub
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Tutorials & <span className="text-teal-600">Guides</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Step-by-step instructions and technical guides to help you master electronics, robotics, and programming.
        </p>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-4 overflow-x-auto pb-12 no-scrollbar justify-start md:justify-center">
        <Link href="/tutorials" scroll={false}>
          <Button variant={!activeCategory ? "teal" : "tealOutline"} className="rounded-2xl px-8">All</Button>
        </Link>
        {categories.map((cat) => (
          <Link key={cat.id} href={`/tutorials?category=${cat.slug}`} scroll={false}>
            <Button variant={activeCategory === cat.slug ? "teal" : "tealOutline"} className="rounded-2xl px-6">
              {cat.name}
            </Button>
          </Link>
        ))}
      </div>

      {/* Content Grid with Suspense */}
      <Suspense key={activeCategory} fallback={<GridSkeleton />}>
        <TutorialsGrid activeCategory={activeCategory} />
      </Suspense>
    </div>
  );
}

async function TutorialsGrid({ activeCategory }: { activeCategory?: string }) {
  const tutorialsResult = await getPublishedTutorials();
  let allTutorials = (tutorialsResult.success && tutorialsResult.data) ? tutorialsResult.data : [];

  const categoriesResult = await getCategories("tutorial");
  const categories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];

  // Filter tutorials if category is selected
  if (activeCategory) {
    allTutorials = allTutorials.filter(tut => tut.categorySlug === activeCategory);
  }

  if (allTutorials.length === 0) {
    return (
      <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No tutorials found</h3>
        <p className="text-gray-500">We're working on bringing you new content. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {allTutorials.map((tutorial) => {
        return (
          <Link 
            key={tutorial.id} 
            href={`/tutorials/${tutorial.categorySlug || 'uncategorized'}/${tutorial.slug}`}
            className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
          >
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
              {tutorial.categoryName && (
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-white/95 backdrop-blur-md text-teal-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit">
                    {tutorial.categoryName}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(tutorial.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                {(tutorial as any).author?.displayName && (
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {(tutorial as any).author.displayName}
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2 leading-snug">
                {tutorial.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
                {tutorial.excerpt || "Learn how to build and program this project with our step-by-step guide."}
              </p>

            </div>
          </Link>
        );
      })}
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
