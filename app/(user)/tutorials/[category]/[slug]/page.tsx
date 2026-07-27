import { getTutorialBySlug, getRelatedTutorialsByCategory } from "../../../../(editor)/dashboard/tutorials/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, Zap, CheckCircle2, Package, BookOpen, Layers, Home, ChevronRight, Calendar, Wrench, Code, ExternalLink, ShoppingCart, ListOrdered, MessageSquare, User } from "lucide-react";
import TableOfContents from "@/components/user/TableOfContents";
import JsonLd from "@/components/seo/JsonLd";
import CodeBlock from "@/components/user/CodeBlock";
import ImageBlock from "@/components/user/ImageBlock";
import AuthorCard from "@/components/user/AuthorCard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

interface TutorialPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: TutorialPageProps): Promise<Metadata> {
  const { slug, category } = await params;
  
  const result = await getTutorialBySlug(slug);

  if (!result.success || !result.data) return { title: "Tutorial Not Found" };
  
  const tutorial = result.data;
  const url = `https://atribot.in/tutorials/${category}/${slug}`;

  return {
    title: tutorial.title + " | Atribot Tutorials",
    description: tutorial.excerpt || "",
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: tutorial.title,
      description: tutorial.excerpt || "",
      url: url,
      type: 'article',
      images: tutorial.featuredImage ? [{ url: tutorial.featuredImage }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: tutorial.title,
      description: tutorial.excerpt || "",
      images: tutorial.featuredImage ? [tutorial.featuredImage] : [],
    },
  };
}

export default async function TutorialDetailPage({ params }: TutorialPageProps) {
  const { slug, category: categorySlug } = await params;

  const result = await getTutorialBySlug(slug);

  if (!result.success || !result.data) {
    notFound();
  }

  const tutorial = result.data;

  // Fetch related tutorials from same category
  let relatedPosts: any[] = [];
  if (tutorial.categoryId) {
    const relatedResult = await getRelatedTutorialsByCategory(tutorial.categoryId, tutorial.id);
    if (relatedResult.success) {
      relatedPosts = relatedResult.data || [];
    }
  }

  const RenderDynamicItems = ({ items, icon: Icon, type }: { items: any[], icon: any, type: 'component' | 'tool' | 'software' }) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="not-prose border border-gray-100 rounded-xl md:rounded-3xl overflow-hidden bg-white shadow-sm my-0">
        <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-b border-gray-100 md:hidden">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
            Swipe right to view full table
          </span>
          <ChevronRight className="h-3 w-3 text-gray-400 animate-pulse" />
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-100 hover:bg-gray-100 border-b border-gray-100">
                <TableHead className="px-6 py-4 w-20 hidden md:table-cell uppercase text-[11px] font-black tracking-widest text-gray-900">Image</TableHead>
                <TableHead className="px-4 md:px-6 py-4 uppercase text-[11px] font-black tracking-widest text-gray-900">Item Name</TableHead>
                {type === 'component' && <TableHead className="px-4 md:px-6 py-4 text-center w-20 md:w-24 uppercase text-[11px] font-black tracking-widest text-gray-900">Qty</TableHead>}
                <TableHead className="px-4 md:px-6 py-4 text-right w-16 md:w-auto uppercase text-[11px] font-black tracking-widest text-gray-900">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item: any, idx: number) => {
                const linkedData = item.item;
                const buyLink = linkedData?.affiliateLink || linkedData?.link;
                const image = linkedData?.image;
                const postLink = type === 'component' ? linkedData?.postLink : null;

                return (
                  <TableRow key={idx} className="hover:bg-gray-50/50 transition-colors border-gray-50">
                    <TableCell className="px-2 py-2 hidden md:table-cell">
                      <div className="w-15 h-15 flex items-center justify-center overflow-hidden relative">
                        {image ? (
                          <Image src={image} alt={item.item?.name || ''} fill className="object-contain p-1" />
                        ) : (
                          <Icon className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="px-2 md:px-6 py-2">
                      <div className="flex flex-col">
                        {postLink ? (
                          <a
                            href={postLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors flex items-center gap-1"
                          >
                            {item.item?.name || 'Unknown Item'}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-sm font-bold text-gray-900">{item.item?.name || 'Unknown Item'}</span>
                        )}
                        {item.comment && <span className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">{item.comment}</span>}
                      </div>
                    </TableCell>
                    {type === 'component' && (
                      <TableCell className="px-4 md:px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[24px] md:min-w-[28px] h-6 md:h-7 px-1.5 md:px-2 bg-blue-50 text-blue-700 text-[10px] md:text-xs font-black rounded-lg border border-blue-100">
                          {item.quantity}
                        </span>
                      </TableCell>
                    )}
                    <TableCell className="px-4 md:px-6 py-4 text-right">
                      {buyLink ? (
                        <a
                          href={buyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 p-2 md:px-4 md:py-2 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black rounded-xl transition-all shadow-sm shadow-blue-200 active:scale-95 uppercase tracking-wider"
                        >
                          {type === 'software' ? (
                            <ExternalLink className="h-3.5 w-3.5 md:h-3 md:w-3" />
                          ) : (
                            <ShoppingCart className="h-3.5 w-3.5 md:h-3 md:w-3" />
                          )}
                          <span className="hidden md:inline ml-1">
                            {type === 'component' && 'Buy Now'}
                            {type === 'tool' && 'Get Tool'}
                            {type === 'software' && 'Download'}
                          </span>
                        </a>
                      ) : (
                        <button
                          disabled
                          className="inline-flex items-center justify-center gap-1.5 p-2 md:px-4 md:py-2 bg-gray-100 text-gray-400 text-[10px] font-black rounded-xl cursor-not-allowed uppercase tracking-wider border border-gray-200"
                        >
                          {type === 'software' ? (
                            <ExternalLink className="h-3.5 w-3.5 md:h-3 md:w-3" />
                          ) : (
                            <ShoppingCart className="h-3.5 w-3.5 md:h-3 md:w-3" />
                          )}
                          <span className="hidden md:inline ml-1">
                            {type === 'component' && 'Buy Now'}
                            {type === 'tool' && 'Get Tool'}
                            {type === 'software' && 'Download'}
                          </span>
                        </button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  };

  const sections = [
    { id: 'introduction', title: 'Introduction', content: tutorial.introduction, icon: Cpu },
    { 
      id: 'components-required', 
      title: 'Components Required', 
      content: tutorial.resolvedComponents && tutorial.resolvedComponents.length > 0 
        ? <RenderDynamicItems items={tutorial.resolvedComponents} icon={Package} type="component" /> 
        : (tutorial.componentsRequired && !tutorial.componentsRequired.startsWith('[') ? tutorial.componentsRequired : null), 
      icon: Package 
    },
    { 
      id: 'tools-required', 
      title: 'Tools Required', 
      content: tutorial.resolvedTools && tutorial.resolvedTools.length > 0 
        ? <RenderDynamicItems items={tutorial.resolvedTools} icon={Wrench} type="tool" /> 
        : (tutorial.toolsRequired && !tutorial.toolsRequired.startsWith('[') ? tutorial.toolsRequired : null), 
      icon: Wrench 
    },
    { 
      id: 'software-required', 
      title: 'Software Required', 
      content: tutorial.resolvedSoftware && tutorial.resolvedSoftware.length > 0 
        ? <RenderDynamicItems items={tutorial.resolvedSoftware} icon={Code} type="software" /> 
        : (tutorial.softwareRequired && !tutorial.softwareRequired.startsWith('[') ? tutorial.softwareRequired : null), 
      icon: Code 
    },
    
    { 
      id: 'circuit-diagram', 
      title: 'Circuit Diagram', 
      content: tutorial.resolvedCircuits && tutorial.resolvedCircuits.length > 0 ? (
        <div className="space-y-4 mt-6 not-prose">
          {tutorial.resolvedCircuits.map((item: any, idx: number) => {
            const url = typeof item === 'string' ? item : item.url;
            const comment = typeof item === 'string' ? null : item.comment;
            
            return (
              <ImageBlock 
                key={idx}
                title={comment || `Circuit Diagram ${idx + 1}`}
                src={url}
                alt={comment || `Circuit Diagram ${idx + 1}`}
              />
            );
          })}
        </div>
      ) : (tutorial.circuitDiagram && !tutorial.circuitDiagram.startsWith('[') ? tutorial.circuitDiagram : null), 
      icon: Zap 
    },
    { 
      id: 'code-explanation', 
      title: 'Source Code', 
      content: tutorial.resolvedCode && tutorial.resolvedCode.length > 0 ? (
        <div className="space-y-4 mt-6">
          {tutorial.resolvedCode.map((item: any, idx: number) => (
            <CodeBlock 
              key={idx}
              title={item.title}
              code={item.code}
              language={item.language}
            />
          ))}
        </div>
      ) : (tutorial.codeExplanation && !tutorial.codeExplanation.startsWith('[') ? tutorial.codeExplanation : null), 
      icon: CheckCircle2 
    },

{ 
      id: 'step-by-step', 
      title: 'Step by Step Instructions', 
      content: tutorial.stepByStep, 
      icon: ListOrdered 
    },
  ].filter(s => {
    if (!s.content) return false;
    if (typeof s.content === 'string') {
      const trimmed = s.content.trim();
      return trimmed !== "" && trimmed !== "<p></p>" && trimmed !== "[]";
    }
    return true;
  });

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
        "name": "Tutorials",
        "item": "https://atribot.in/tutorials"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tutorial.category?.name,
        "item": `https://atribot.in/tutorials/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": tutorial.title,
        "item": `https://atribot.in/tutorials/${categorySlug}/${slug}`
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
          <Link href="/tutorials" className="hover:text-blue-600 transition-colors">
            Tutorials
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/tutorials/${categorySlug}`} className="hover:text-blue-600 transition-colors">
            {tutorial.category?.name || categorySlug}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900 line-clamp-1">{tutorial.title}</span>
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
                {tutorial.title}
              </h1>

              {tutorial.featuredImage && (
                <div className="mb-8 group relative">
                  <div className="relative overflow-hidden rounded-xl shadow-lg border border-gray-100 aspect-video">
                    <Image
                      src={tutorial.featuredImage}
                      alt={tutorial.title}
                      fill
                      className="object-cover transition-transform duration-700"
                      priority
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-8 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                {tutorial.author && (
                  <Link 
                    href={`/authors/${tutorial.author.slug}`}
                    className="flex items-center gap-3 group flex-shrink-0"
                  >
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl ring-2 ring-gray-50 group-hover:ring-blue-100 transition-all">
                      {tutorial.author.avatar ? (
                        <Image
                          src={tutorial.author.avatar}
                          alt={tutorial.author.displayName}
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
                        {tutorial.author.displayName}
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
                      {new Date(tutorial.updatedAt).toLocaleDateString('en-US', { 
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
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                  <div className="prose prose-blue prose-table:my-0 max-w-none text-[16px] md:text-[17px] lg:text-[18px] text-gray-600 leading-relaxed">
                    {typeof section.content === 'string' ? (
                      <div dangerouslySetInnerHTML={{ 
                        __html: section.content.replace(/<table/g, `
                          <div class="md:hidden flex items-center justify-between px-4 py-2 bg-gray-50 border border-b-0 border-gray-100 rounded-t-xl text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <span>Swipe right to view full table</span>
                            <svg class="h-3 w-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                          </div>
                          <div class="relative w-full overflow-auto border border-gray-100 rounded-xl md:rounded-3xl my-0 [&_p]:my-0 shadow-sm">
                            <table class="w-full caption-bottom text-sm p-0 m-0"
                        `).replace(/<thead>/g, '<thead class="[&_tr]:border-b bg-gray-100">')
                          .replace(/<tbody>/g, '<tbody class="[&_tr:last-child]:border-0">')
                          .replace(/<tr>/g, '<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">')
                          .replace(/<th/g, '<th class="h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] uppercase text-[11px] font-black tracking-widest"')
                          .replace(/<td/g, '<td class="p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]"')
                          .replace(/<\/table>/g, '</table></div>') 
                      }} />
                    ) : (
                      section.content
                    )}
                  </div>
                </section>
              ))}
            </div>
          </article>

          {/* Right Sidebar: Related Posts */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-10 lg:mt-0">
              <h4 className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">
                RELATED TUTORIALS
              </h4>
              <div className="space-y-6">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/tutorials/${categorySlug}/${post.slug}`}
                    className="group flex gap-4 p-2 rounded-2xl transition-all hover:bg-gray-50 border border-transparent hover:border-gray-100 items-center"
                  >
                    <div className="w-28 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100 relative shadow-sm">
                      {post.featuredImage ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-blue-50 flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-blue-200" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                      <h5 className="text-[14px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h5>
                    </div>
                  </Link>
                ))}
                
                {relatedPosts.length === 0 && (
                  <p className="text-sm text-gray-400 italic">No related tutorials found.</p>
                )}
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
