import { getProjectBySlug, getRelatedProjectsByCategory } from "../../../../(editor)/dashboard/projects/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, Zap, CheckCircle2, Package, BookOpen, Layers, Home, ChevronRight, Calendar, Wrench, Code, ExternalLink, ShoppingCart, ListOrdered, MessageSquare, GraduationCap,ArrowRight,FolderOpen } from "lucide-react";
import TableOfContents from "@/components/user/TableOfContents";
import JsonLd from "@/components/seo/JsonLd";
import CodeBlock from "@/components/user/CodeBlock";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProjectPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug, category } = await params;
  
  const result = await getProjectBySlug(slug);

  if (!result.success || !result.data) return { title: "Project Not Found" };
  
  const project = result.data;
  const url = `https://atribot.com/projects/${category}/${slug}`;

  return {
    title: project.title + " | Atribot Projects",
    description: project.excerpt || "",
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: project.title,
      description: project.excerpt || "",
      url: url,
      type: 'article',
      images: project.featuredImage ? [{ url: project.featuredImage }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.excerpt || "",
      images: project.featuredImage ? [project.featuredImage] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug, category: categorySlug } = await params;

  const result = await getProjectBySlug(slug);

  if (!result.success || !result.data) {
    notFound();
  }

  const project = result.data;

  // Fetch related projects from same category
  let relatedPosts: any[] = [];
  if (project.categoryId) {
    const relatedResult = await getRelatedProjectsByCategory(project.categoryId, project.id);
    if (relatedResult.success) {
      relatedPosts = relatedResult.data || [];
    }
  }

  const RenderDynamicItems = ({ items, icon: Icon, type }: { items: any[], icon: any, type: 'component' | 'tool' | 'software' }) => {
    if (!items || items.length === 0) return null;
    return (
      <div className="not-prose mt-8 border border-gray-100 rounded-3xl overflow-hidden bg-white shadow-sm">
        <div className="flex items-center justify-between px-6 py-3 bg-gray-50/50 border-b border-gray-100 md:hidden">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
            Swipe right to view full table
          </span>
          <ChevronRight className="h-3 w-3 text-gray-400 animate-pulse" />
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/30">
                <TableHead className="px-6 py-4 w-20 hidden md:table-cell uppercase text-[11px] font-black tracking-widest">Image</TableHead>
                <TableHead className="px-4 md:px-6 py-4 uppercase text-[11px] font-black tracking-widest">Item Name</TableHead>
                {type === 'component' && <TableHead className="px-4 md:px-6 py-4 text-center w-20 md:w-24 uppercase text-[11px] font-black tracking-widest">Qty</TableHead>}
                <TableHead className="px-4 md:px-6 py-4 text-right w-16 md:w-auto uppercase text-[11px] font-black tracking-widest">Action</TableHead>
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
                            className="text-sm font-bold text-green-600 hover:text-green-700 hover:underline transition-colors flex items-center gap-1"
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
                        <span className="inline-flex items-center justify-center min-w-[24px] md:min-w-[28px] h-6 md:h-7 px-1.5 md:px-2 bg-green-50 text-green-700 text-[10px] md:text-xs font-black rounded-lg border border-green-100">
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
                          className="inline-flex items-center justify-center gap-1.5 p-2 md:px-4 md:py-2 bg-green-600 hover:bg-green-700 text-white text-[10px] font-black rounded-xl transition-all shadow-sm shadow-green-200 active:scale-95 uppercase tracking-wider"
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
    { id: 'introduction', title: 'Introduction', content: project.introduction, icon: Cpu },
    { 
      id: 'knowledge-required', 
      title: 'Knowledge Required', 
      content: project.resolvedKnowledge && project.resolvedKnowledge.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {project.resolvedKnowledge.map((tut: any) => (
            <Link 
              key={tut.id} 
              href={`/tutorials/${tut.categorySlug || 'uncategorized'}/${tut.slug}`}
              className="group flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:border-green-100 transition-all duration-300"
            >
              <div className="relative h-20 w-32 flex-shrink-0 rounded-xl overflow-hidden bg-green-50 border border-gray-50 shadow-inner">
                {tut.featuredImage ? (
                  <Image 
                    src={tut.featuredImage} 
                    alt={tut.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <BookOpen className="h-8 w-8 text-green-200" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm md:text-base font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2 leading-tight mb-2">
                  {tut.title}
                </h4>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded uppercase tracking-widest">
                    Tutorial
                  </span>
                  <ArrowRight className="h-3 w-3 text-green-600 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : null, 
      icon: GraduationCap 
    },
    { 
      id: 'components-required', 
      title: 'Components Required', 
      content: project.resolvedComponents && project.resolvedComponents.length > 0 
        ? <RenderDynamicItems items={project.resolvedComponents} icon={Package} type="component" /> 
        : (project.componentsRequired && !project.componentsRequired.startsWith('[') ? project.componentsRequired : null), 
      icon: Package 
    },
    { 
      id: 'tools-required', 
      title: 'Tools Required', 
      content: project.resolvedTools && project.resolvedTools.length > 0 
        ? <RenderDynamicItems items={project.resolvedTools} icon={Wrench} type="tool" /> 
        : (project.toolsRequired && !project.toolsRequired.startsWith('[') ? project.toolsRequired : null), 
      icon: Wrench 
    },
    { 
      id: 'software-required', 
      title: 'Software Required', 
      content: project.resolvedSoftware && project.resolvedSoftware.length > 0 
        ? <RenderDynamicItems items={project.resolvedSoftware} icon={Code} type="software" /> 
        : (project.softwareRequired && !project.softwareRequired.startsWith('[') ? project.softwareRequired : null), 
      icon: Code 
    },
    
    { 
      id: 'circuit-diagram', 
      title: 'Circuit Diagram', 
      content: project.resolvedCircuits && project.resolvedCircuits.length > 0 ? (
        <div className="space-y-12 mt-8">
          {project.resolvedCircuits.map((item: any, idx: number) => {
            const url = typeof item === 'string' ? item : item.url;
            const comment = typeof item === 'string' ? null : item.comment;
            
            return (
              <div key={idx} className="group">
                {comment && (
                  <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-green-500 rounded-full" />
                    {comment}
                  </h3>
                )}
                <div className="relative overflow-hidden rounded-3xl border border-gray-100 shadow-sm group-hover:shadow-xl group-hover:border-green-100 transition-all duration-500">
                  <img
                    src={url}
                    alt={`Circuit Diagram ${idx + 1}`}
                    className="w-full h-auto object-contain bg-gray-50/50 group-hover:scale-[1.02] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (project.circuitDiagram && !project.circuitDiagram.startsWith('[') ? project.circuitDiagram : null), 
      icon: Zap 
    },
    { 
      id: 'code-explanation', 
      title: 'Source Code', 
      content: project.resolvedCode && project.resolvedCode.length > 0 ? (
        <div className="space-y-4 mt-6">
          {project.resolvedCode.map((item: any, idx: number) => (
            <CodeBlock 
              key={idx}
              title={item.title}
              code={item.code}
              language={item.language}
            />
          ))}
        </div>
      ) : (project.codeExplanation && !project.codeExplanation.startsWith('[') ? project.codeExplanation : null), 
      icon: CheckCircle2 
    },
    { 
      id: 'step-by-step', 
      title: 'Step by Step Instructions', 
      content: project.stepByStep, 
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
        "item": "https://atribot.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": "https://atribot.com/projects"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.category?.name,
        "item": `https://atribot.com/projects/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": project.title,
        "item": `https://atribot.com/projects/${categorySlug}/${slug}`
      }
    ]
  };

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-green-600 transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/projects" className="hover:text-green-600 transition-colors">
            Projects
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/projects/${categorySlug}`} className="hover:text-green-600 transition-colors">
            {project.category?.name || categorySlug}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900 line-clamp-1">{project.title}</span>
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
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600 bg-green-50 px-2.5 py-1 rounded">
                  PROJECT
                </span>
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Layers className="h-3.5 w-3.5" />
                  <span className="text-xs font-bold">{project.category?.name}</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                {project.title}
              </h1>

              {project.excerpt && (
                <p className="text-xl text-gray-500 leading-relaxed mb-6">
                  {project.excerpt}
                </p>
              )}

              <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-wider">
                <Calendar className="h-4 w-4" />
                <span>Last updated {new Date(project.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </header>

            {project.featuredImage && (
              <div className="mb-12 overflow-hidden rounded-3xl shadow-sm border border-gray-100 relative aspect-video">
                <Image
                  src={project.featuredImage}
                  alt={project.title}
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
                  <div className="prose prose-lg prose-green max-w-none text-gray-600 leading-relaxed">
                    {typeof section.content === 'string' ? (
                      <div dangerouslySetInnerHTML={{ 
                        __html: section.content.replace(/<table/g, `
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

          {/* Right Sidebar: Related Projects */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-12 lg:mt-0">
              <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6">
                RELATED PROJECTS
              </h4>
              <div className="space-y-6">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/projects/${categorySlug}/${post.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-gray-100">
                      {post.featuredImage ? (
                        <Image
                          src={post.featuredImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-green-50 flex items-center justify-center">
                          <FolderOpen className="w-8 h-8 text-green-200" />
                        </div>
                      )}
                    </div>
                    <h5 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2 text-sm leading-snug">
                      {post.title}
                    </h5>
                  </Link>
                ))}
                
                {relatedPosts.length === 0 && (
                  <p className="text-sm text-gray-400 italic">No related projects found.</p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
