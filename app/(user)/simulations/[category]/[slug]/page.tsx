import { getSimulationBySlug, getCategoryBySlug, getPublishedSimulations } from "../../../../(admin)/admin/simulations/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Gamepad2, Home, ChevronRight, Calendar, Play } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";

interface SimulationPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: SimulationPageProps): Promise<Metadata> {
  const { slug, category } = await params;
  
  const result = await getSimulationBySlug(slug);

  if (!result.success || !result.data) return { title: "Simulation Not Found" };
  
  const simulation = result.data;
  const url = `https://atribot.com/simulations/${category}/${slug}`;

  return {
    title: simulation.name + " | Atribot Simulations",
    description: simulation.description || "",
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: simulation.name,
      description: simulation.description || "",
      url: url,
      type: 'website',
      images: simulation.thumbnail ? [{ url: simulation.thumbnail }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: simulation.name,
      description: simulation.description || "",
      images: simulation.thumbnail ? [simulation.thumbnail] : [],
    },
  };
}

export default async function SimulationDetailPage({ params }: SimulationPageProps) {
  const { slug, category: categorySlug } = await params;

  const result = await getSimulationBySlug(slug);

  if (!result.success || !result.data) {
    notFound();
  }

  const simulation = result.data;

  // Extract h2 headings from description and add IDs
  const h2Headings: { id: string; text: string }[] = [];
  let processedDescription = simulation.description;
  if (simulation.description && simulation.description !== "<p></p>") {
    processedDescription = simulation.description.replace(/<h2>(.*?)<\/h2>/gis, (match, text) => {
      // Create a slug ID from the text
      const id = text
        .toLowerCase()
        .replace(/<[^>]+>/g, '') // Remove any HTML tags inside h2
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      h2Headings.push({ id, text: text.replace(/<[^>]+>/g, '') });
      return `<h2 id="${id}">${text}</h2>`;
    });
  }

  // Fetch related simulations from same category
  let relatedSimulations: any[] = [];
  if (simulation.categoryId) {
    const allSimulationsResult = await getPublishedSimulations();
    if (allSimulationsResult.success && allSimulationsResult.data) {
      relatedSimulations = allSimulationsResult.data
        .filter(s => s.categoryId === simulation.categoryId && s.id !== simulation.id)
        .slice(0, 3);
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://atribot.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Simulations",
        "item": "https://atribot.com/simulations"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": simulation.category?.name,
        "item": `https://atribot.com/simulations/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": simulation.name,
        "item": `https://atribot.com/simulations/${categorySlug}/${slug}`
      }
    ]
  };

  return (
    <>
      <style>{`
        /* Scroll offset for anchored sections */
        [id]:target {
          scroll-margin-top: 100px;
        }
        
        /* For h2 elements in description */
        [id^="description-"]:target {
          scroll-margin-top: 100px;
        }
      `}</style>
      <div className="bg-white min-h-screen">
        <JsonLd data={breadcrumbSchema} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[14px] md:text-[15px] lg:text-[16px] text-gray-500 mb-6">
          <Link href="/" className="hover:text-purple-600 transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/simulations" className="hover:text-purple-600 transition-colors">
            Simulations
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/simulations/${categorySlug}`} className="hover:text-purple-600 transition-colors">
            {simulation.category?.name || categorySlug}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900 line-clamp-1">{simulation.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] gap-8">
          {/* Left Sidebar: Table of Contents */}
          <aside className="lg:block hidden">
            <div className="lg:sticky lg:top-24">
              <h4 className="text-[14px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">
                CONTENTS
              </h4>
              <nav className="space-y-2">
                <a 
                  href="#simulation" 
                  className="block text-[14px] text-gray-600 hover:text-purple-600 transition-colors py-1.5 border-l-2 border-transparent hover:border-purple-600 pl-3"
                >
                  Simulation
                </a>
                {simulation.images && simulation.images.length > 0 && (
                  <a 
                    href="#screenshots" 
                    className="block text-[14px] text-gray-600 hover:text-purple-600 transition-colors py-1.5 border-l-2 border-transparent hover:border-purple-600 pl-3"
                  >
                    Screenshots
                  </a>
                )}
                {simulation.description && simulation.description !== "<p></p>" && (
                  <>
                    <a 
                      href="#description" 
                      className="block text-[14px] text-gray-600 hover:text-purple-600 transition-colors py-1.5 border-l-2 border-transparent hover:border-purple-600 pl-3"
                    >
                      Description
                    </a>
                    {h2Headings.map((heading, index) => (
                      <a 
                        key={index}
                        href={`#${heading.id}`} 
                        className="block text-[13px] text-gray-500 hover:text-purple-600 transition-colors py-1 border-l-2 border-transparent hover:border-purple-600 pl-5"
                      >
                        {heading.text}
                      </a>
                    ))}
                  </>
                )}
                {relatedSimulations.length > 0 && (
                  <a 
                    href="#related" 
                    className="block text-[14px] text-gray-600 hover:text-purple-600 transition-colors py-1.5 border-l-2 border-transparent hover:border-purple-600 pl-3"
                  >
                    More Simulations
                  </a>
                )}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <article className="min-w-0">
           
            {/* Simulation Display */}
            <div id="simulation" className="mb-12">
              <Link href={simulation.url || '#'} 
                    className="aspect-video relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 flex items-center justify-center group cursor-pointer"
              >
                {simulation.thumbnail ? (
                  <Image
                    src={simulation.thumbnail}
                    alt={simulation.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <Gamepad2 className="h-24 w-24 text-gray-300" />
                )}
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="bg-white rounded-full p-4 shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <Play className="h-8 w-8 text-purple-600 ml-1" />
                  </div>
                </div>
                
                {/* "Try Simulation" Text */}
                <div className="absolute bottom-6 left-6 right-6 text-center">
                  <p className="text-white text-lg font-bold drop-shadow-lg">
                    Click to Try This Simulation
                  </p>
                </div>
              </Link>
            </div>

                   <header className="mb-8">
              <h1 className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                {simulation.name}
              </h1>
              
            </header>

            {/* Screenshots Gallery */}
            {simulation.images && simulation.images.length > 0 && (
              <div id="screenshots" className="mb-12">
                <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight mb-6">
                  Screenshots
                </h2>
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                  {simulation.images.map((image: string, index: number) => (
                    <div key={index} className="flex-shrink-0 w-[320px] aspect-video relative overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
                      <Image
                        src={image}
                        alt={`Screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {simulation.description && simulation.description !== "<p></p>" && (
              <div id="description" className="mb-12">
                 <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight mb-4">
                  Description
                </h2>
                <div 
                  className="prose prose-purple prose-table:my-0 max-w-none text-[16px] md:text-[17px] lg:text-[18px] text-gray-600 leading-relaxed" 
                  dangerouslySetInnerHTML={{ 
                    __html: typeof processedDescription === 'string' ? processedDescription.replace(/<table/g, `
                      <div class="md:hidden flex items-center justify-between px-4 py-2 bg-gray-50 border border-b-0 border-gray-100 rounded-t-xl text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <span>Swipe right to view full table</span>
                        <svg class="h-3 w-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                      </div>
                      <div class="relative w-full overflow-auto border border-gray-100 rounded-xl md:rounded-3xl my-0 [&_p]:my-0 shadow-sm">
                        <table class="w-full caption-bottom text-sm"
                    `).replace(/<thead>/g, '<thead class="[&_tr]:border-b bg-gray-100">')
                      .replace(/<tbody>/g, '<tbody class="[&_tr:last-child]:border-0">')
                      .replace(/<tr>/g, '<tr class="border-b transition-colors hover:bg-gray-50/50">')
                      .replace(/<th/g, '<th class="h-12 px-4 text-left align-middle font-bold text-gray-900 uppercase text-[11px] tracking-widest"')
                      .replace(/<td/g, '<td class="p-4 align-middle text-gray-600"')
                      .replace(/<\/table>/g, '</table></div>') : ''
                  }}
                />
              </div>
            )}

            {/* Related Simulations */}
            {relatedSimulations.length > 0 && (
              <div id="related" className="mt-20 p-8 rounded-3xl bg-gray-50 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 mb-8 tracking-tight">More Simulations</h2>
                  <div className="grid gap-6 sm:grid-cols-3">
                    {relatedSimulations.map((sim: any) => (
                      <Link 
                        key={sim.id}
                        href={`/simulations/${sim.categorySlug || 'uncategorized'}/${sim.slug}`} 
                        className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 border border-gray-100"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                          <Gamepad2 className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-purple-600 mb-1">Simulation</p>
                          <h3 className="text-[20px] md:text-[24px] font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug">{sim.name}</h3>
                        </div>
                        <div className="mt-auto flex items-center text-[14px] md:text-[15px] lg:text-[16px] font-bold text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          Explore <ChevronRight className="h-3 w-3 ml-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Right Sidebar: Related Simulations */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-10 lg:mt-0">
              <h4 className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 px-2">
                RELATED SIMULATIONS
              </h4>
              <div className="space-y-4">
                {relatedSimulations.map((sim: any) => (
                  <Link
                    key={sim.id}
                    href={`/simulations/${sim.categorySlug || 'uncategorized'}/${sim.slug}`}
                    className="group flex gap-4 p-2 rounded-2xl transition-all hover:bg-gray-50 border border-transparent hover:border-gray-100 items-center"
                  >
                    <div className="w-28 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100 relative shadow-sm">
                      {sim.thumbnail ? (
                        <Image
                          src={sim.thumbnail}
                          alt={sim.name}
                          fill
                          className="object-cover transition-transform duration-500 "
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Gamepad2 className="h-6 w-6 text-gray-200" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                      <span className="text-[9px] font-black text-purple-600 uppercase tracking-widest mb-1">
                        {sim.categoryName || 'Simulation'}
                      </span>
                      <h5 className="text-[14px] font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 leading-tight">
                        {sim.name}
                      </h5>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
      </div>
    </>
  );
}
