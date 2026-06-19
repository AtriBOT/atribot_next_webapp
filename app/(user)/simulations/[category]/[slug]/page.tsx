import { getSimulationBySlug, getPublishedSimulations } from "../../../../(admin)/admin/simulations/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { FaHtml5 } from "react-icons/fa";
import Link from "next/link";
import { Gamepad2, Home, ChevronRight, Play } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import ScreenshotsGallery from "./ScreenshotsGallery";
import TableOfContents from "@/components/user/TableOfContents";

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

  const sections = [
    { id: 'topics', title: 'Topics', content: simulation.topics?.join('\n'), isArray: true },
    { id: 'learning-goals', title: 'Learning Goals', content: simulation.learningGoals?.join('\n'), isArray: true },
    { id: 'inclusive-features', title: 'Inclusive Features', content: simulation.inclusiveFeatures?.join('\n'), isArray: true },
    { id: 'system-requirements', title: 'System Requirements', content: simulation.systemRequirements },
  ].filter(s => s.content && s.content !== "<p></p>" && s.content !== "");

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

  const renderContent = (section: any) => {
    if (section.isArray && section.content) {
      const items = section.content.split('\n').filter((item: string) => item.trim());
      if (items.length === 0) return null;
      
      let icon: React.ReactNode = null;
      if (section.id === 'topics') {
        icon = <div className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 flex-shrink-0" />;
      } else if (section.id === 'learning-goals') {
        icon = <svg className="mt-1 w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>;
      } else if (section.id === 'inclusive-features') {
        icon = <svg className="mt-1 w-5 h-5 text-purple-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>;
      }
      
      const listClass = section.id === 'learning-goals' ? 'space-y-3' : 'space-y-2';
      
      return (
        <ul className={listClass}>
          {items.map((item: string, index: number) => (
            <li key={index} className="flex items-start gap-3">
              {icon}
              <span className="text-[16px] md:text-[17px] lg:text-[18px] text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      );
    }
    
    return (
      <div 
        className="prose prose-purple prose-table:my-0 max-w-none text-[16px] md:text-[17px] lg:text-[18px] text-gray-600 leading-relaxed" 
        dangerouslySetInnerHTML={{ 
          __html: typeof section.content === 'string' ? section.content.replace(/<table/g, `
            <div class="md:hidden flex items-center justify-between px-4 py-2 bg-gray-50 border border-b-0 border-gray-100 rounded-t-xl text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <span>Swipe right to view full table</span>
              <svg class="h-3 w-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7z"></path></svg>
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
    );
  };

  return (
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

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] gap-10">
          {/* Left Sidebar: Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h4 className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">
                ON THIS PAGE
              </h4>
              <TableOfContents sections={sections.map(({ id, title }) => ({ id, title }))} />
            </div>
          </aside>

          {/* Main Content */}
          <article className="min-w-0">
            <header className="mb-8">
              <div className="flex items-center gap-2 justify-between">
                <h1 className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                {simulation.name}
              </h1>
              <FaHtml5 className="h-12 w-12 text-red-600" />
              </div>
              
              {/* Thumbnail */}
              {simulation.thumbnail && (
                <div className="mb-8 group relative">
                  <Link href={simulation.url || '#'} className="aspect-video relative overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center group cursor-pointer rounded-xl shadow-lg">
                    <Image
                      src={simulation.thumbnail}
                      alt={simulation.name}
                      fill
                      className="object-cover transition-transform duration-300"
                      priority
                    />
                    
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
              )}
              <p className="text-[16px] md:text-[18px] lg:text-[20px] text-gray-600">
                {simulation.description}
              </p>
              
            </header>

            {/* Screenshots Gallery */}
            {simulation.images && simulation.images.length > 0 && (
              <ScreenshotsGallery images={simulation.images} />
            )}

            <div className="space-y-12">
              {sections.map((section) => {
                return (
                  <section key={section.id} id={section.id} className="scroll-mt-20">
                    <div className="flex items-center gap-4 mb-2">
                      <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight">
                        {section.title}
                      </h2>
                    </div>
                    {renderContent(section)}
                  </section>
                );
              })}
            </div>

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
  );
}
