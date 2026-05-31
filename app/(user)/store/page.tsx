

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllKits } from "@/db/index";
import { Button } from "@/components/ui/button";

export default async function Kits() {
  const kits = await getAllKits();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in-up">
          <div className="text-center mb-12 ">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Kits</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-24 h-1 bg-blue-600 rounded-full"></div>
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find our STEM learning kits here to help you build circuits and learn with you kids hands-on.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kits.map((kit) => (
              <div key={kit.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                {/* Image - 1:1 ratio */}
                <div className="aspect-square bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
                  <img
                    src={kit.images[0]}
                    alt={kit.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 truncate" title={kit.name}>{kit.name}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {kit.description.split(' ').slice(0, 20).join(' ')}{kit.description.split(' ').length > 20 ? '...' : ''}
                  </p>

                  {/* Button */}
                  <Link href={`/store/${kit.slug}`} className="block mt-4">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-300 flex items-center justify-center gap-2 group">
                      Know more about kit
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

    </div>
  );
}
