import { getComponentBySlug, getRelatedComponentsByCategory } from "../../../../(editor)/dashboard/components/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, Rocket, BookOpen, Home, ChevronRight, Calendar, User } from "lucide-react";
import TableOfContents from "@/components/user/TableOfContents";
import JsonLd from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

interface ComponentPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ComponentPageProps): Promise<Metadata> {
  const { slug, category } = await params;
  
  const result = await getComponentBySlug(slug);

  if (!result.success || !result.data) return { title: "Component Not Found" };
  
  const component = result.data;
  const url = `https://atribot.in/components/${category}/${slug}`;

  return {
    title: component.title + " | Atribot Components",
    description: component.excerpt || "",
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: component.title,
      description: component.excerpt || "",
      url: url,
      type: 'article',
      images: component.featuredImage ? [{ url: component.featuredImage }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: component.title,
      description: component.excerpt || "",
      images: component.featuredImage ? [component.featuredImage] : [],
    },
  };
}

export default async function ComponentDetailPage({ params }: ComponentPageProps) {
  const { slug, category: categorySlug } = await params;

  const result = await getComponentBySlug(slug);

  if (!result.success || !result.data) {
    notFound();
  }

  const component = result.data;

  // Fetch related posts from same category
  let relatedPosts: any[] = [];
  if (component.categoryId) {
    const relatedResult = await getRelatedComponentsByCategory(component.categoryId, component.id);
    if (relatedResult.success) {
      relatedPosts = relatedResult.data || [];
    }
  }

  const sections = [
    { id: 'introduction', title: 'Introduction', content: component.introduction },
    { id: 'main-parts', title: 'Main Parts', content: component.mainParts },
    { id: 'pinouts', title: 'Pinouts', content: component.pinout },
    { id: 'specifications', title: 'Specifications', content: component.specifications },
    { id: 'working-principle', title: 'Working Principle', content: component.workingPrinciple },
    { id: 'advantage-disadvantage', title: 'Advantages & Disadvantages', content: component.advantageDisadvantage },
    { id: 'applications', title: 'Applications', content: component.applications },
  ].filter(s => s.content && s.content !== "<p></p>" && s.content !== "");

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
        "name": "Components",
        "item": "https://atribot.in/components"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": component.category?.name,
        "item": `https://atribot.in/components/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": component.title,
        "item": `https://atribot.in/components/${categorySlug}/${slug}`
      }
    ]
  };

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[14px] md:text-[15px] lg:text-[16px] text-gray-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/components" className="hover:text-blue-600 transition-colors">
            Components
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/components/${categorySlug}`} className="hover:text-blue-600 transition-colors">
            {component.category?.name || categorySlug}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900 line-clamp-1">{component.title}</span>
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
              <h1 className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                {component.title}
              </h1>
               {component.featuredImage && (
              <div className="mb-8 group relative">
                <div className="relative overflow-hidden rounded-xl shadow-lg border border-gray-100 aspect-video">
                  <Image
                    src={component.featuredImage}
                    alt={component.title}
                    fill
                    className="object-cover transition-transform duration-700"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
                  />
                </div>
              </div>
            )}
              <div className="flex items-center gap-8 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                {component.author && (
                  <Link 
                    href={`/authors/${component.author.slug}`}
                    className="flex items-center gap-3 group flex-shrink-0"
                  >
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl ring-2 ring-gray-50 group-hover:ring-blue-100 transition-all">
                      {component.author.avatar ? (
                        <Image
                          src={component.author.avatar}
                          alt={component.author.displayName}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gray-50 text-gray-400">
                          <User className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-[12px] md:text-[13px] lg:text-[14px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Written by</p>
                      <p className="text-[14px] md:text-[15px] lg:text-[16px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {component.author.displayName}
                      </p>
                    </div>
                  </Link>
                )}

                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[12px] md:text-[13px] lg:text-[14px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Last updated</p>
                    <p className="text-[14px] md:text-[15px] lg:text-[16px] font-bold text-gray-900">
                      {new Date(component.updatedAt).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </header>
            
            <div className="space-y-12">
              {sections.map((section) => {
                return (                  <section key={section.id} id={section.id} className="scroll-mt-20">
                    <div className="flex items-center gap-4 mb-2">
                      <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight">
                        {section.title}
                      </h2>
                    </div>
                    <div 
                      className="prose prose-blue prose-table:my-0 max-w-none text-[16px] md:text-[17px] lg:text-[18px] text-gray-600 leading-relaxed" 
                      dangerouslySetInnerHTML={{ 
                        __html: typeof section.content === 'string' ? section.content.replace(/<table/g, `
                          <div class="md:hidden flex items-center justify-between px-4 py-2 bg-gray-50 border border-b-0 border-gray-100 rounded-t-xl text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <span>Swipe right to view full table</span>
                            <svg class="h-3 w-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                          </div>
                          <div class="relative w-full overflow-auto border border-gray-100 rounded-xl md:rounded-3xl my-0 [&_p]:my-0 shadow-sm">
                            <table class="w-full caption-bottom text-sm p-0 m-0"
                        `).replace(/<thead>/g, '<thead class="[&_tr]:border-b bg-gray-100">')
                          .replace(/<tbody>/g, '<tbody class="[&_tr:last-child]:border-0">')
                          .replace(/<tr>/g, '<tr class="border-b transition-colors hover:bg-gray-50/50">')
                          .replace(/<th/g, '<th class="h-12 px-4 text-left align-middle font-bold text-gray-900 uppercase text-[11px] tracking-widest"')
                          .replace(/<td/g, '<td class="p-4 align-middle text-gray-600"')
                          .replace(/<\/table>/g, '</table></div>') : ''
                      }}
                    />
                  </section>
                );
              })}

              {component.content && component.content !== "<p></p>" && (
                <div 
                  className="prose prose-blue prose-table:my-0 max-w-none text-[16px] md:text-[17px] lg:text-[18px] text-gray-600 leading-relaxed" 
                  dangerouslySetInnerHTML={{ 
                    __html: typeof component.content === 'string' ? component.content.replace(/<table/g, `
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
              )}
            </div>

            {(component.tutorial || component.project) && (
              <div className="mt-20 p-8 rounded-3xl bg-gray-50 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 mb-8 tracking-tight">Expand Your Knowledge</h2>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {component.tutorial && (
                      <Link 
                        href={`/tutorials/general/${component.tutorial.slug}`} 
                        className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 border border-gray-100"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                          <BookOpen className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-blue-600 mb-1">Tutorial</p>
                          <h3 className="text-[24px] md:text-[28px] lg:text-[32px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">{component.tutorial.title}</h3>
                        </div>
                        <div className="mt-auto flex items-center text-[14px] md:text-[15px] lg:text-[16px] font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          Read Tutorial <ChevronRight className="h-3 w-3 ml-1" />
                        </div>
                      </Link>
                    )}
                    {component.project && (
                      <Link 
                        href={`/projects/general/${component.project.slug}`} 
                        className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 border border-gray-100"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 shadow-sm">
                          <Rocket className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-green-600 mb-1">Project</p>
                          <h3 className="text-[24px] md:text-[28px] lg:text-[32px] font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2 leading-snug">{component.project.title}</h3>
                        </div>
                        <div className="mt-auto flex items-center text-[14px] md:text-[15px] lg:text-[16px] font-bold text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          View Project <ChevronRight className="h-3 w-3 ml-1" />
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Right Sidebar: Related Posts */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-10 lg:mt-0">
              <h4 className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 px-2">
                RELATED COMPONENTS
              </h4>
              <div className="space-y-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/components/${categorySlug}/${post.slug}`}
                    className="group flex gap-4 p-2 rounded-2xl transition-all hover:bg-gray-50 border border-transparent hover:border-gray-100 items-center"
                  >
                    <div className="w-28 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100 relative shadow-sm">
                      {post.featuredImage ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-500 "
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Cpu className="h-6 w-6 text-gray-200" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                      <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1">
                        {post.category?.name || 'Component'}
                      </span>
                      <h5 className="text-[14px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                        {post.title}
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
