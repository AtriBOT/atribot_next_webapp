import { searchAll } from "./_actions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { Search, BookOpen, Rocket, Wrench, ArrowRight, Layers } from "lucide-react";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query } = await searchParams;
  const result = await searchAll(query || "");
  const data = result.success ? result.data : { tutorials: [], projects: [], components: [] };

  const totalResults = (data?.tutorials?.length || 0) + (data?.projects?.length || 0) + (data?.components?.length || 0);

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Search Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4 animate-fade-in-up">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Search Results
              </h1>
            </div>
            {query ? (
              <div className="animate-fade-in-up animation-delay-100">
                <p className="text-lg text-gray-600">
                  Found <span className="font-bold text-blue-600">{totalResults}</span> results for 
                  <span className="inline-block ml-2 px-3 py-1 bg-gray-100 rounded-lg font-semibold text-gray-900 italic">"{query}"</span>
                </p>
              </div>
            ) : (
              <p className="text-lg text-gray-600 animate-fade-in-up animation-delay-100">
                Enter a search term to explore our library of tutorials, projects, and components.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <Tabs defaultValue="tutorials" className="w-full">
          <div className="flex justify-center mb-6 md:mb-10 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            <TabsList className="inline-flex h-11 md:h-12 items-center justify-center rounded-xl bg-white p-1 text-gray-500 shadow-sm border min-w-max">
              <TabsTrigger 
                value="tutorials" 
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg px-4 md:px-6 py-2 text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                <BookOpen className="w-4 h-4 mr-1.5 md:mr-2" />
                <span className="hidden sm:inline">Tutorials</span>
                <span className="sm:hidden">Tuts</span>
                <span className="ml-1 text-[10px] md:text-xs opacity-80">({data?.tutorials?.length || 0})</span>
              </TabsTrigger>
              <TabsTrigger 
                value="projects" 
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg px-4 md:px-6 py-2 text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                <Rocket className="w-4 h-4 mr-1.5 md:mr-2" />
                <span className="hidden sm:inline">Projects</span>
                <span className="sm:hidden">Proj</span>
                <span className="ml-1 text-[10px] md:text-xs opacity-80">({data?.projects?.length || 0})</span>
              </TabsTrigger>
              <TabsTrigger 
                value="components" 
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg px-4 md:px-6 py-2 text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-sm"
              >
                <Wrench className="w-4 h-4 mr-1.5 md:mr-2" />
                <span className="hidden sm:inline">Components</span>
                <span className="sm:hidden">Comp</span>
                <span className="ml-1 text-[10px] md:text-xs opacity-80">({data?.components?.length || 0})</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="mt-6">
            <TabsContent value="tutorials" className="animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.tutorials?.length === 0 ? (
                  <NoResults category="tutorials" icon={<BookOpen className="w-12 h-12" />} />
                ) : (
                  data?.tutorials?.map((item: any) => (
                    <ResultCard key={item.id} item={item} type="tutorials" color="blue" />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="projects" className="animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.projects?.length === 0 ? (
                  <NoResults category="projects" icon={<Rocket className="w-12 h-12" />} />
                ) : (
                  data?.projects?.map((item: any) => (
                    <ResultCard key={item.id} item={item} type="projects" color="purple" />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="components" className="animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.components?.length === 0 ? (
                  <NoResults category="components" icon={<Wrench className="w-12 h-12" />} />
                ) : (
                  data?.components?.map((item: any) => (
                    <ResultCard key={item.id} item={item} type="components" color="green" />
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

function ResultCard({ item, type, color }: { item: any; type: string; color: string }) {
  const href = `/${type}/${item.categorySlug}/${item.slug}`;
  
  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
    green: "bg-green-50 text-green-600 border-green-100",
  };

  const hoverColorMap: Record<string, string> = {
    blue: "hover:border-blue-200",
    purple: "hover:border-purple-200",
    green: "hover:border-green-200",
  };

  return (
    <Link href={href} className="group">
      <div className={`h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 ${hoverColorMap[color]}`}>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
          {item.featuredImage ? (
            <Image
              src={item.featuredImage}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <Layers className="w-12 h-12 text-gray-200" />
            </div>
          )}
          <div className="absolute top-4 left-4">
            <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border backdrop-blur-md ${colorMap[color]}`}>
              {item.categoryName}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
          <p className="text-gray-600 line-clamp-3 text-sm leading-relaxed mb-6">
            {item.excerpt || "Discover more about this " + type.slice(0, -1) + " and learn how to build amazing things."}
          </p>
          <div className="flex items-center text-sm font-bold text-blue-600">
            Read More
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

function NoResults({ category, icon }: { category: string; icon: React.ReactNode }) {
  return (
    <div className="col-span-full py-20 px-4 text-center bg-white rounded-3xl border border-dashed border-gray-300 shadow-sm">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gray-50 text-gray-400 mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">No {category} found</h3>
      <p className="text-gray-500 max-w-xs mx-auto">
        We couldn't find any {category} matching your search. Try adjusting your keywords.
      </p>
    </div>
  );
}
