import { getSimulationBySlug, getPublishedSimulations } from "../../../../(admin)/admin/simulations/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Gamepad2, Home, Play } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { getPlainText } from "@/lib/rich-text";

export const dynamic = "force-dynamic";

interface SimulationPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

function getSimulationHref(value: string | null | undefined): string | null {
  const href = value?.trim();
  if (!href) return null;
  if (href.startsWith("/") && !href.startsWith("//")) return href;

  try {
    const url = new URL(href);
    return url.protocol === "http:" || url.protocol === "https:" ? href : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: SimulationPageProps): Promise<Metadata> {
  const { slug, category } = await params;
  
  const result = await getSimulationBySlug(slug);

  if (!result.success || !result.data) return { title: "Simulation Not Found" };
  
  const simulation = result.data;
  const description = getPlainText(simulation.description);
  const url = `https://atribot.in/simulations/${category}/${slug}`;

  return {
    title: simulation.name,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: simulation.name,
      description,
      url: url,
      type: 'website',
      images: simulation.thumbnail ? [{ url: simulation.thumbnail }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: simulation.name,
      description,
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
  const simulationHref = getSimulationHref(simulation.url);
  const isExternalSimulation = !!simulationHref && !simulationHref.startsWith("/");
  const isLocalSimulationFile =
    !!simulationHref &&
    simulationHref.startsWith("/simulations/") &&
    /\.html(?:[?#]|$)/i.test(simulationHref);

  // Fetch related simulations from same category
  const allSimulationsResult = simulation.categoryId
    ? await getPublishedSimulations()
    : null;
  const relatedSimulations =
    allSimulationsResult?.success && allSimulationsResult.data
      ? allSimulationsResult.data
          .filter(
            (item) =>
              item.categoryId === simulation.categoryId &&
              item.id !== simulation.id
          )
          .slice(0, 3)
      : [];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://atribot.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Simulations",
        "item": "https://atribot.in/simulations"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": simulation.category?.name,
        "item": `https://atribot.in/simulations/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": simulation.name,
        "item": `https://atribot.in/simulations/${categorySlug}/${slug}`
      }
    ]
  };

  const renderContent = (section: {
    id?: string;
    isArray?: boolean;
    content?: string | null;
  }) => {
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
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-gray-500">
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

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="min-w-0">
            <header className="mb-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-1.5 text-sm font-semibold text-purple-700">
                <Gamepad2 className="h-4 w-4" />
                {simulation.category?.name || "Simulation"}
              </div>
              <h1 className="mb-8 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
                {simulation.name}
              </h1>
              
              <section className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-lg">
                <div className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <Gamepad2 className="h-4 w-4 text-purple-600" />
                    Interactive Preview
                  </div>
                  <span className="text-xs text-gray-500">Sandboxed</span>
                </div>
                <div className="relative aspect-video bg-white">
                  {simulationHref ? (
                    <iframe
                      src={simulationHref}
                      title={`${simulation.name} interactive simulation preview`}
                      sandbox={`allow-scripts allow-forms allow-pointer-lock${isLocalSimulationFile ? " allow-same-origin" : ""}`}
                      allow="fullscreen; pointer-lock"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : simulation.thumbnail ? (
                    <Image
                      src={simulation.thumbnail}
                      alt={simulation.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 760px"
                      className="object-cover"
                      priority
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Gamepad2 className="h-20 w-20 text-purple-200" />
                    </div>
                  )}
                </div>
              </section>
              {simulation.description && (
                renderContent({ content: simulation.description })
              )}
              {simulationHref ? (
                <Link
                  href={simulationHref}
                  target={isExternalSimulation ? "_blank" : undefined}
                  rel={isExternalSimulation ? "noopener noreferrer" : undefined}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-700"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Launch Simulation
                  {isExternalSimulation && <ArrowUpRight className="h-4 w-4" />}
                </Link>
              ) : (
                <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  This simulation does not have a launch URL yet.
                </p>
              )}
            </header>

          </article>

          {/* Right Sidebar: Related Simulations */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-10 lg:mt-0">
              <h2 className="mb-5 px-2 text-sm font-bold uppercase tracking-widest text-gray-400">
                Related Simulations
              </h2>
              {relatedSimulations.length > 0 ? (
                <div className="space-y-3">
                {relatedSimulations.map((sim) => (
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
                      <h3 className="text-[14px] font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2 leading-tight">
                        {sim.name}
                      </h3>
                    </div>
                  </Link>
                ))}
                </div>
              ) : (
                <p className="px-2 text-sm text-gray-500">
                  More simulations in this category are coming soon.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
