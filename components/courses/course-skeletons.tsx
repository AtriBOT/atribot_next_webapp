import { Skeleton } from "@/components/ui/skeleton";

export function CourseListSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 md:px-10 md:py-10">
      <div className="text-center mb-12">
        <Skeleton className="h-10 w-48 mx-auto mb-4" />
        <div className="flex items-center justify-center gap-2 mb-4">
          <Skeleton className="w-24 h-1 rounded-full" />
          <Skeleton className="w-3 h-3 rounded-full" />
        </div>
        <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden">
            <Skeleton className="aspect-video w-full" />
            <div className="p-6">
              <Skeleton className="h-7 w-3/4 mb-2" />
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-2/3 mb-4" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CourseDetailSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-18 space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <Skeleton className="w-full aspect-video" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                  <Skeleton className="h-4 w-24" />
                  <div className="space-y-3 pt-2">
                    <Skeleton className="h-14 w-full rounded-xl" />
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <Skeleton className="h-10 w-full rounded-xl" />
                      <Skeleton className="h-10 w-full rounded-xl" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="space-y-3">
              <Skeleton className="h-7 w-48 mb-4" />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="rounded-lg border p-2 bg-white border-gray-200">
                  <div className="flex gap-4">
                    <Skeleton className="flex-shrink-0 h-20 w-36 rounded-md" />
                    <div className="flex-1 min-w-0 py-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Skeleton className="h-3 w-16" />
                        <Skeleton className="h-3 w-3 rounded-full" />
                      </div>
                      <Skeleton className="h-5 w-1/2 mb-2" />
                      <div className="space-y-1">
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-3/4" />
                      </div>
                    </div>
                    <Skeleton className="flex-shrink-0 h-4 w-10 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LessonDetailSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-0 py-0 md:px-6 md:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="aspect-video w-full bg-gray-200" />
            <div className="mt-6 space-y-4 px-4 md:px-0">
              <Skeleton className="h-8 w-3/4" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4 px-4 lg:px-0">
              <Skeleton className="w-5 h-5 rounded-full" />
              <Skeleton className="h-7 w-48" />
            </div>
            <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="p-3 border-b border-gray-100 flex gap-3">
                  <Skeleton className="flex-shrink-0 w-24 h-14 rounded" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Skeleton className="h-3 w-16" />
                      <Skeleton className="h-3 w-3 rounded-full" />
                    </div>
                    <Skeleton className="h-4 w-full mb-1" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                  <Skeleton className="flex-shrink-0 h-3 w-10 mt-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
