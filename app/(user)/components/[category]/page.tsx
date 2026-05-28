import { getCategoryBySlug, getComponentsByCategory } from "../../../(editor)/dashboard/components/_actions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, LayoutGrid, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categoryResult = await getCategoryBySlug(resolvedParams.category);

  if (!categoryResult.success || !categoryResult.data) {
    notFound();
  }

  const category = categoryResult.data;
  const componentsResult = await getComponentsByCategory(category.id);
  const components = (componentsResult.success && componentsResult.data) ? componentsResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb / Back Link */}
      <Link href="/components">
        <Button variant="ghost" className="mb-8 -ml-2 text-gray-500 hover:text-blue-600 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to All Categories
        </Button>
      </Link>

      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
            <LayoutGrid className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{category.name}</h1>
            <p className="text-gray-500 mt-1">Explore all hardware components in this category</p>
          </div>
        </div>
        {category.description && (
          <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
            {category.description}
          </p>
        )}
      </div>

      {components && components.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {components.map((component) => (
            <div key={component.id} className="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden">
                {component.featuredImage ? (
                  <Image
                    src={component.featuredImage}
                    alt={component.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-50 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-blue-200" />
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                    {category.name}
                  </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(component.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                  {component.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1 leading-relaxed">
                  {component.excerpt || "Learn about the technical details, pinout, and working principle of this hardware component."}
                </p>

                <Link href={`/components/${category.slug}/${component.slug}`} className="mt-auto">
                  <Button className="w-full bg-gray-50 hover:bg-blue-600 text-gray-900 hover:text-white border-none rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group/btn py-6 font-bold shadow-none hover:shadow-lg hover:shadow-blue-200">
                    View Documentation
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No components found</h3>
          <p className="text-gray-500 max-w-xs mx-auto">We haven't added any components to this category yet. Check back soon!</p>
          <Link href="/components" className="inline-block mt-8">
            <Button variant="outline" className="rounded-xl px-8">
              Explore Other Categories
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
