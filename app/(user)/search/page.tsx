import { searchAll } from "./_actions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { Search, BookOpen, Rocket, Cpu, Clock, Layers } from "lucide-react";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query } = await searchParams;
  const result = await searchAll(query || "");
  const data = result.success ? result.data : { tutorials: [], projects: [], components: [] };

  const totalResults = (data?.tutorials?.length || 0) + (data?.projects?.length || 0) + (data?.components?.length || 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Search Header */}
      <div className="relative overflow-hidden bg-white pt-16 pb-8">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-60 translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="relative container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
              <Search className="w-4 h-4" />
              Search Results
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-[1.1] animate-fade-in-up animation-delay-100">
              {query ? (
                <>
                  Results for <span className="text-blue-600">"{query}"</span>
                </>
              ) : (
                "Library Search"
              )}
            </h1>

            {query ? (
              <div className="animate-fade-in-up animation-delay-200">
                <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium leading-relaxed">
                  We found <span className="text-blue-600 font-bold">{totalResults}</span> matches across our tutorials, projects, and component library.
                </p>
              </div>
            ) : (
              <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium leading-relaxed animate-fade-in-up animation-delay-200">
                Enter a search term to explore our library of tutorials, projects, and hardware components.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-7xl">
        <Tabs defaultValue="tutorials" className="w-full space-y-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-gray-100">
            <div>
              <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight mb-2">
                Discovery Hub
              </h2>
              <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium">Explore filtered results by category below.</p>
            </div>
            
            <TabsList className="bg-transparent p-0 gap-4 overflow-x-auto no-scrollbar flex-nowrap max-w-full justify-start md:justify-center border-none pb-2 h-fit group-data-horizontal/tabs:h-fit">
              <TabsTrigger 
                value="tutorials" 
                className="rounded-2xl px-8 py-3 text-sm font-bold uppercase tracking-wide transition-all h-fit
                  data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-[#14b8a6] data-[state=inactive]:text-[#14b8a6] data-[state=inactive]:hover:bg-[#14b8a6]/10
                  data-[state=active]:bg-[#14b8a6] data-[state=active]:text-white data-[state=active]:border-[#0d9488] data-[state=active]:border-b-4 data-[state=active]:translate-y-[2px] data-[state=active]:active:border-b-0
                  whitespace-nowrap cursor-pointer shadow-none"
              >
                Tutorials ({data?.tutorials?.length || 0})
              </TabsTrigger>
              <TabsTrigger 
                value="projects" 
                className="rounded-2xl px-8 py-3 text-sm font-bold uppercase tracking-wide transition-all h-fit
                  data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-[#f97316] data-[state=inactive]:text-[#f97316] data-[state=inactive]:hover:bg-[#f97316]/10
                  data-[state=active]:bg-[#f97316] data-[state=active]:text-white data-[state=active]:border-[#ea580c] data-[state=active]:border-b-4 data-[state=active]:translate-y-[2px] data-[state=active]:active:border-b-0
                  whitespace-nowrap cursor-pointer shadow-none"
              >
                Projects ({data?.projects?.length || 0})
              </TabsTrigger>
              <TabsTrigger 
                value="components" 
                className="rounded-2xl px-8 py-3 text-sm font-bold uppercase tracking-wide transition-all h-fit
                  data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-[#3b82f6] data-[state=inactive]:text-[#3b82f6] data-[state=inactive]:hover:bg-[#3b82f6]/10
                  data-[state=active]:bg-[#3b82f6] data-[state=active]:text-white data-[state=active]:border-[#2563eb] data-[state=active]:border-b-4 data-[state=active]:translate-y-[2px] data-[state=active]:active:border-b-0
                  whitespace-nowrap cursor-pointer shadow-none"
              >
                Components ({data?.components?.length || 0})
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="mt-0">
            <TabsContent value="tutorials" className="m-0 focus-visible:outline-none animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.tutorials?.length === 0 ? (
                  <NoResults category="tutorials" icon={<BookOpen className="w-12 h-12" />} />
                ) : (
                  data?.tutorials?.map((item: any) => (
                    <ResultCard key={item.id} item={item} type="tutorial" color="teal" />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="projects" className="m-0 focus-visible:outline-none animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.projects?.length === 0 ? (
                  <NoResults category="projects" icon={<Rocket className="w-12 h-12" />} />
                ) : (
                  data?.projects?.map((item: any) => (
                    <ResultCard key={item.id} item={item} type="project" color="orange" />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="components" className="m-0 focus-visible:outline-none animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.components?.length === 0 ? (
                  <NoResults category="components" icon={<Cpu className="w-12 h-12" />} />
                ) : (
                  data?.components?.map((item: any) => (
                    <ResultCard key={item.id} item={item} type="component" color="blue" />
                  ))
                )}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

function ResultCard({ item, type, color }: { item: any; type: string; color: 'blue' | 'orange' | 'teal' }) {
  const hoverColorClasses = {
    blue: "group-hover:text-blue-600",
    orange: "group-hover:text-orange-600",
    teal: "group-hover:text-teal-600"
  };

  const badgeColorClasses = {
    blue: "text-blue-600",
    orange: "text-orange-600",
    teal: "text-teal-600"
  };

  const iconColorClasses = {
    blue: "text-blue-200",
    orange: "text-orange-200",
    teal: "text-teal-200"
  };

  const href = `/${type}s/${item.categorySlug || 'general'}/${item.slug}`;

  return (
    <Link 
      href={href}
      className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-gray-50">
        {item.featuredImage ? (
          <Image
            src={item.featuredImage}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${iconColorClasses[color]}`}>
            {type === 'tutorial' && <BookOpen className="w-12 h-12" />}
            {type === 'project' && <Rocket className="w-12 h-12" />}
            {type === 'component' && <Cpu className="w-12 h-12" />}
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className={`bg-white/95 backdrop-blur-md ${badgeColorClasses[color]} text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit`}>
            {item.categoryName || 'General'}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

        <h3 className={`text-xl font-bold text-gray-900 mb-3 ${hoverColorClasses[color]} transition-colors line-clamp-2`}>
          {item.title}
        </h3>
        
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
          {item.excerpt || `Explore this ${type} to learn more about robotics and electronics.`}
        </p>
      </div>
    </Link>
  );
}

function NoResults({ category, icon }: { category: string; icon: React.ReactNode }) {
  return (
    <div className="col-span-full py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200 text-center">
      <div className="bg-white w-24 h-24 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-center mx-auto mb-8">
        <div className="text-gray-300">
          {icon}
        </div>
      </div>
      <h3 className="text-2xl md:text-[28px] lg:text-[32px] font-bold text-gray-900 mb-3 tracking-tight">
        No {category} found
      </h3>
      <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium max-w-xs mx-auto">
        We couldn't find any {category} matching your search. Try adjusting your keywords.
      </p>
    </div>
  );
}
