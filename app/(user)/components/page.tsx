import { getCategories, getPublishedComponents } from "../../(editor)/dashboard/components/_actions";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Tag, LayoutGrid, Cpu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default async function ComponentsRootPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeCategory } = await searchParams;
  const categoriesResult = await getCategories("component");
  const categories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Cpu className="w-4 h-4" />
          Hardware Library
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Electronic <span className="text-blue-600">Components</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Detailed guides, pinouts, and specifications for sensors, actuators, and microcontrollers to help you build better robotics projects.
        </p>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-4 overflow-x-auto pb-12 no-scrollbar justify-start md:justify-center">
        <Link href="/components" scroll={false}>
          <Button variant={!activeCategory ? "blue" : "blueOutline"} className="rounded-2xl px-8">All</Button>
        </Link>
        {categories.map((cat) => (
          <Link key={cat.id} href={`/components?category=${cat.slug}`} scroll={false}>
            <Button variant={activeCategory === cat.slug ? "blue" : "blueOutline"} className="rounded-2xl px-6">
              {cat.name}
            </Button>
          </Link>
        ))}
      </div>

      {/* Content Grid with Suspense */}
      <Suspense key={activeCategory} fallback={<GridSkeleton />}>
        <ComponentsGrid activeCategory={activeCategory} />
      </Suspense>
    </div>
  );
}

async function ComponentsGrid({ activeCategory }: { activeCategory?: string }) {
  const componentsResult = await getPublishedComponents();
  let allComponents = (componentsResult.success && componentsResult.data) ? componentsResult.data : [];

  if (activeCategory) {
    allComponents = allComponents.filter(comp => comp.categorySlug === activeCategory);
  }

  if (allComponents.length === 0) {
    return (
      <div className="text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
        <Cpu className="w-16 h-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No components found</h3>
        <p className="text-gray-500">The hardware library is currently being updated.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {allComponents.map((component) => (
        <Link 
          key={component.id} 
          href={`/components/${component.categorySlug || 'uncategorized'}/${component.slug}`}
          className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
        >
          <div className="aspect-video relative overflow-hidden bg-gray-50">
            {component.featuredImage ? (
              <Image
                src={component.featuredImage}
                alt={component.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-blue-200">
                <Cpu className="w-12 h-12" />
              </div>
            )}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="bg-white/95 backdrop-blur-md text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit">
                {component.categoryName || 'General'}
              </span>
            </div>
          </div>

          <div className="p-6 flex flex-col flex-grow">
            <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {new Date(component.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
                {(component as any).author?.displayName && (
                <span className=" flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {(component as any).author.displayName}
                </span>
              )}
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
              {component.title}
            </h3>
            
            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
              {component.excerpt || "Explore technical specifications and implementation guides for this electronic component."}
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
        <div key={i} className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col h-[450px]">
          <Skeleton className="aspect-video w-full" />
          <div className="p-6 space-y-4 flex flex-col flex-grow">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-20 w-full" />
            <div className="mt-auto">
              <Skeleton className="h-12 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
