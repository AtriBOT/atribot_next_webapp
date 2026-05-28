import { getCategories, getPublishedComponents } from "../../(editor)/dashboard/components/_actions";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Tag, LayoutGrid, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function ComponentsRootPage() {
  const categoriesResult = await getCategories("component");
  const categories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];
  
  const componentsResult = await getPublishedComponents();
  const allComponents = (componentsResult.success && componentsResult.data) ? componentsResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Cpu className="w-4 h-4" />
          Hardware Library
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Component <span className="text-blue-600">Documentation</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Detailed guides, pinouts, and specifications for sensors, actuators, and microcontrollers to help you build better robotics projects.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <LayoutGrid className="w-6 h-6 text-blue-600" />
            Browse by Category
          </h2>
        </div>
        
        {categories.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/components/${category.slug}`} className="group">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 h-full flex flex-col items-center text-center">
                  <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-300">
                    <Tag className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{category.name}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-6">{category.description || `Explore our collection of ${category.name} components.`}</p>
                  <div className="mt-auto text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    View Components
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
            <Tag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No component categories found.</p>
          </div>
        )}
      </div>

      {/* Recent Components */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Cpu className="w-6 h-6 text-blue-600" />
            Recently Added
          </h2>
          <Link href="/articles" className="text-blue-600 font-bold hover:underline flex items-center gap-1">
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {allComponents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allComponents.slice(0, 6).map((component) => {
              // Find category name for the badge
              const category = categories.find(c => c.id === component.categoryId);
              return (
                <div key={component.id} className="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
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
                    {category && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-white/90 backdrop-blur-md text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                          {category.name}
                        </span>
                      </div>
                    )}
                  </div>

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

                    <Link href={`/components/${component.categorySlug || 'uncategorized'}/${component.slug}`} className="mt-auto">
                      <Button className="w-full bg-gray-50 border border-gray-300 hover:bg-blue-600 text-gray-900 board hover:text-white border rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group/btn py-6 font-bold shadow-none hover:shadow-lg hover:shadow-blue-200">
                        View Documentation
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No components found</h3>
            <p className="text-gray-500">We're working on bringing you new content. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
