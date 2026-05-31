import { Skeleton } from "@/components/ui/skeleton";
import { Search } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Search Header Skeleton */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center animate-pulse">
                <Search className="h-6 w-6 text-gray-300" />
              </div>
              <Skeleton className="h-10 w-64 md:h-12" />
            </div>
            <Skeleton className="h-6 w-full max-w-md" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        {/* Tabs Skeleton */}
        <div className="flex justify-center mb-6 md:mb-10">
          <div className="inline-flex h-11 md:h-12 w-full max-w-md items-center justify-center rounded-xl bg-white p-1 shadow-sm border">
            <Skeleton className="h-full w-1/3 rounded-lg mx-1" />
            <Skeleton className="h-full w-1/3 rounded-lg mx-1" />
            <Skeleton className="h-full w-1/3 rounded-lg mx-1" />
          </div>
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-[400px]">
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="p-6 space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <Skeleton className="h-4 w-24 mt-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
