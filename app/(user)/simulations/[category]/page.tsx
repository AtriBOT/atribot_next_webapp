import { getCategoryBySlug, getSimulationsByCategory } from "../../../(admin)/admin/simulations/_actions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Gamepad2, Clock } from "lucide-react";
import Image from "next/image";
import { getPlainText } from "@/lib/rich-text";

export default async function SimulationCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = await params;
  const categoryResult = await getCategoryBySlug(resolvedParams.category);

  if (!categoryResult.success || !categoryResult.data) {
    notFound();
  }

  const category = categoryResult.data;
  const simulationsResult = await getSimulationsByCategory(category.id);
  const simulations = (simulationsResult.success && simulationsResult.data) ? simulationsResult.data : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Gamepad2 className="w-4 h-4" />
          Simulation Category
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          {category.name} <span className="text-purple-600">Simulations</span>
        </h1>
        {category.description && (
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {category.description}
          </p>
        )}
      </div>

      {simulations && simulations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {simulations.map((simulation) => (
            <div
              key={simulation.id} 
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <Link href={`/simulations/${category.slug}/${simulation.slug}`} className="block">
                <div className="aspect-video relative overflow-hidden bg-gray-50">
                  {simulation.thumbnail ? (
                    <Image
                      src={simulation.thumbnail}
                      alt={simulation.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-purple-50 flex items-center justify-center text-purple-200">
                      <Gamepad2 className="w-12 h-12" />
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-md text-purple-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      {category.name}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(simulation.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                    {simulation.name}
                  </h3>
                  
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
                    {getPlainText(simulation.description) || "Explore this interactive simulation to learn and experiment."}
                  </p>
                </div>
              </Link>

            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <Gamepad2 className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No simulations found</h3>
          <p className="text-gray-500">Check back soon for new simulations in this category.</p>
        </div>
      )}
    </div>
  );
}
