import { searchAll } from "./_actions";
import Link from "next/link";
import Image from "next/image";
import { Search, Gamepad2 } from "lucide-react";
import { getPlainText } from "@/lib/rich-text";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query } = await searchParams;
  const result = await searchAll(query || "");
  const simulations =
    result.success && result.data ? result.data.simulations : [];
  const totalResults = simulations.length;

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
            <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
              <Search className="w-4 h-4" />
              Simulation Search
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-[1.1]">
              {query ? (
                <>
                  Results for <span className="text-purple-600">&quot;{query}&quot;</span>
                </>
              ) : (
                "Search Simulations"
              )}
            </h1>

            {query ? (
              <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium leading-relaxed">
                We found <span className="text-purple-600 font-bold">{totalResults}</span> matching simulations.
              </p>
            ) : (
              <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium leading-relaxed">
                Enter a search term to explore our interactive simulation library.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-7xl">
        {simulations.length === 0 ? (
          <NoResults category="simulations" query={query} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {simulations.map((item: any) => (
              <ResultCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ResultCard({ item }: { item: any }) {
  const href = `/simulations/${item.categorySlug || "uncategorized"}/${item.slug}`;

  return (
    <Link
      href={href}
      className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-gray-50">
        {item.thumbnail ? (
          <Image
            src={item.thumbnail}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-purple-50 flex items-center justify-center text-purple-200">
            <Gamepad2 className="w-12 h-12" />
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-white/95 backdrop-blur-md text-purple-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit">
            {item.categoryName || "Simulation"}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
          {item.name}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
          {getPlainText(item.description) ||
            "Explore this interactive simulation to learn and experiment."}
        </p>
      </div>
    </Link>
  );
}

function NoResults({ category, query }: { category: string; query?: string }) {
  return (
    <div className="col-span-full py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200 text-center">
      <div className="bg-white w-24 h-24 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-center mx-auto mb-8">
        <Gamepad2 className="w-12 h-12 text-gray-300" />
      </div>
      <h3 className="text-2xl md:text-[28px] lg:text-[32px] font-bold text-gray-900 mb-3 tracking-tight">
        No {category} found
      </h3>
      <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium max-w-md mx-auto">
        {query
          ? `We couldn't find any simulations matching "${query}". Try adjusting your keywords.`
          : "Search for a simulation by name or description."}
      </p>
      <Link
        href="/simulations"
        className="inline-block mt-8 text-purple-600 font-bold hover:underline"
      >
        Browse all simulations →
      </Link>
    </div>
  );
}
