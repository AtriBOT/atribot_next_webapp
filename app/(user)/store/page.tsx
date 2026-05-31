import Link from "next/link";
import { ArrowRight, ShoppingCart, Tag } from "lucide-react";
import { getAllKits } from "@/db/index";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function Kits() {
  const kits = await getAllKits();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <ShoppingCart className="w-4 h-4" />
          AtriBOT store
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Robotics & STEM <span className="text-blue-600">Kits</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Find our hands-on STEM learning kits here to help you build circuits, learn coding, and create amazing projects with your kids.
        </p>
      </div>

      {kits.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {kits.map((kit) => (
            <div key={kit.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="aspect-square relative overflow-hidden bg-gray-50">
                {kit.images && kit.images[0] ? (
                  <Image
                    src={kit.images[0]}
                    alt={kit.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <ShoppingCart className="w-12 h-12" />
                  </div>
                )}
                {kit.offerPrice && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      Sale
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {kit.name}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-6 flex-grow leading-relaxed">
                  {kit.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <div className="flex flex-col">
                    {kit.offerPrice ? (
                      <>
                        <span className="text-2xl font-bold text-gray-900">₹{kit.offerPrice}</span>
                        <span className="text-sm text-gray-400 line-through">₹{kit.price}</span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-gray-900">₹{kit.price}</span>
                    )}
                  </div>
                  <Link href={`/store/${kit.slug}`}>
                    <Button variant="primary" className="px-6 font-bold">
                      Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <Tag className="w-16 h-16 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No kits found</h3>
          <p className="text-gray-500">We're currently updating our stock. Please check back later!</p>
        </div>
      )}
    </div>
  );
}
