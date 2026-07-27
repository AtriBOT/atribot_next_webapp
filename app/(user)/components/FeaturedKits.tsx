import Link from "next/link";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { getAllKits } from "@/db/index";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default async function FeaturedKits() {
  const kits = await getAllKits();
  const featuredKits = kits.slice(0, 4);

  if (featuredKits.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Robotics <span className="text-blue-600">Kits</span>
            </h2>
            <p className="text-lg text-gray-600">
              Hands-on learning starts here. Choose from our curated selection of beginner-friendly robotics and electronics kits.
            </p>
          </div>
          <div>
            <Link href="/store" aria-label="View all robotics kits in our store" className="hidden md:inline-flex">
              <Button variant="blueOutline" className="flex items-center gap-2">
                View All Kits <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredKits.map((kit) => (
            <div key={kit.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="aspect-square relative overflow-hidden bg-gray-50">
                {kit.images && kit.images[0] ? (
                  <Image
                    src={kit.images[0]}
                    alt={kit.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
                <p className="text-gray-500 text-sm line-clamp-2 mb-6 flex-grow">
                  {kit.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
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
                    <Button variant="blue" size="sm">
                      Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link href="/store" aria-label="View all robotics kits in our store">
            <Button variant="blueOutline" className="w-full flex items-center justify-center gap-2">
              View All Kits <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
