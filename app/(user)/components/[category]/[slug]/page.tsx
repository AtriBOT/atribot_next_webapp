import { getComponentBySlug, getRelatedComponentsByCategory } from "../../../../(editor)/dashboard/components/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, List, Zap, CheckCircle2, Package, Rocket, BookOpen, Layers, Home, ChevronRight, Calendar } from "lucide-react";
import TableOfContents from "@/components/user/TableOfContents";
import JsonLd from "@/components/seo/JsonLd";
import AuthorCard from "@/components/user/AuthorCard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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
  const url = `https://atribot.com/components/${category}/${slug}`;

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
    { id: 'introduction', title: 'Introduction', content: component.introduction, icon: Cpu },
    { id: 'main-parts', title: 'Main Parts', content: component.mainParts, icon: Layers },
    { id: 'pinouts', title: 'Pinouts', content: component.pinout, icon: List },
    { id: 'specifications', title: 'Specifications', content: component.specifications, icon: Zap },
    { id: 'working-principle', title: 'Working Principle', content: component.workingPrinciple, icon: CheckCircle2 },
    { id: 'advantage-disadvantage', title: 'Advantages & Disadvantages', content: component.advantageDisadvantage, icon: List },
    { id: 'applications', title: 'Applications', content: component.applications, icon: Package },
  ].filter(s => s.content && s.content !== "<p></p>" && s.content !== "");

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
        "name": "Components",
        "item": "https://atribot.com/components"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": component.category?.name,
        "item": `https://atribot.com/components/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": component.title,
        "item": `https://atribot.com/components/${categorySlug}/${slug}`
      }
    ]
  };

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] gap-12">
          {/* Left Sidebar: Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">
                ON THIS PAGE
              </h4>
              <TableOfContents sections={sections.map(({ id, title }) => ({ id, title }))} />
            </div>
          </aside>

          {/* Main Content */}
          <article className="min-w-0">
            <header className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                  COMPONENT
                </span>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Layers className="h-3.5 w-3.5" />
                  <span className="text-xs font-bold">{component.category?.name}</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                {component.title}
              </h1>

              {component.excerpt && (
                <p className="text-xl text-gray-500 leading-relaxed mb-6">
                  {component.excerpt}
                </p>
              )}

              <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wider">
                <Calendar className="h-4 w-4" />
                <span>Last updated {new Date(component.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </header>

            {component.featuredImage && (
              <div className="mb-12 overflow-hidden rounded-3xl shadow-sm border border-gray-100 relative aspect-video">
                <Image
                  src={component.featuredImage}
                  alt={component.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div className="space-y-16">
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100 tracking-tight">
                    {section.title}
                  </h2>
                  <div 
                    className="prose prose-lg prose-blue max-w-none text-gray-600 leading-relaxed" 
                    dangerouslySetInnerHTML={{ 
                      __html: typeof section.content === 'string' ? section.content.replace(/<table/g, `
                        <div class="md:hidden flex items-center justify-between px-4 py-2 bg-gray-50 border border-b-0 border-gray-100 rounded-t-xl text-[10px] font-black text-gray-400 uppercase tracking-widest mt-4">
                          <span>Swipe right to view full table</span>
                          <svg class="h-3 w-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                        </div>
                        <div class="relative w-full overflow-auto border border-gray-100 rounded-xl md:rounded-3xl mb-8 [&_p]:my-0">
                          <table class="w-full caption-bottom text-sm p-0 m-0"
                      `).replace(/<thead>/g, '<thead class="[&_tr]:border-b bg-gray-50/30">')
                        .replace(/<tbody>/g, '<tbody class="[&_tr:last-child]:border-0">')
                        .replace(/<tr>/g, '<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">')
                        .replace(/<th/g, '<th class="h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] uppercase text-[11px] font-black tracking-widest"')
                        .replace(/<td/g, '<td class="p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]"')
                        .replace(/<\/table>/g, '</table></div>') : ''
                    }}
                  />
                </section>
              ))}

              {component.content && component.content !== "<p></p>" && (
                <div 
                  className="prose prose-lg prose-blue max-w-none text-gray-600 leading-relaxed" 
                  dangerouslySetInnerHTML={{ 
                    __html: typeof component.content === 'string' ? component.content.replace(/<table/g, `
                      <div class="md:hidden flex items-center justify-between px-4 py-2 bg-gray-50 border border-b-0 border-gray-100 rounded-t-xl text-[10px] font-black text-gray-400 uppercase tracking-widest mt-4">
                        <span>Swipe right to view full table</span>
                        <svg class="h-3 w-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                      </div>
                      <div class="relative w-full overflow-auto border border-gray-100 rounded-xl md:rounded-3xl mb-8 [&_p]:my-0">
                        <table class="w-full caption-bottom text-sm"
                    `).replace(/<thead>/g, '<thead class="[&_tr]:border-b bg-gray-50/30">')
                      .replace(/<tbody>/g, '<tbody class="[&_tr:last-child]:border-0">')
                      .replace(/<tr>/g, '<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">')
                      .replace(/<th/g, '<th class="h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] uppercase text-[11px] font-black tracking-widest"')
                      .replace(/<td/g, '<td class="p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]"')
                      .replace(/<\/table>/g, '</table></div>') : ''
                  }}
                />
              )}
            </div>

            {(component.tutorial || component.project) && (
              <div className="mt-20 p-10 rounded-3xl bg-gray-50 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Tutorial & Projects</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {component.tutorial && (
                    <Link 
                      href={`/tutorials/general/${component.tutorial.slug}`} 
                      className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md border border-gray-100"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-1">Tutorial</p>
                        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">{component.tutorial.title}</h3>
                      </div>
                    </Link>
                  )}
                  {component.project && (
                    <Link 
                      href={`/projects/general/${component.project.slug}`} 
                      className="group flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md border border-gray-100"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600 group-hover:scale-110 transition-transform">
                        <Rocket className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-green-600 mb-1">Project</p>
                        <h3 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2">{component.project.title}</h3>
                      </div>
                    </Link>
                  )}
                </div>
              </div>
            )}

            {component.author && <AuthorCard author={component.author} />}
          </article>

          {/* Right Sidebar: Related Posts */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-12 lg:mt-0">
              <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">
                RELATED POSTS
              </h4>
              <div className="space-y-6">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/components/${categorySlug}/${post.slug}`}
                    className="group flex gap-4 items-start"
                  >
                    <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100 relative">
                      {post.featuredImage ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Cpu className="h-5 w-5 text-gray-300" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-[13px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight mb-1">
                        {post.title}
                      </h5>
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                        Component
                      </span>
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
