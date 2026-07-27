import { getProjectBySlug, getRelatedProjectsByCategory } from "../../../../(editor)/dashboard/projects/_actions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, Zap, CheckCircle2, Package, BookOpen, Layers, Home, ChevronRight, Calendar, Wrench, Code, ExternalLink, ShoppingCart, ListOrdered, MessageSquare, GraduationCap,ArrowRight,FolderOpen, User, Crown, Lock, Play, Video } from "lucide-react";
import TableOfContents from "@/components/user/TableOfContents";
import JsonLd from "@/components/seo/JsonLd";
import CodeBlock from "@/components/user/CodeBlock";
import ImageBlock from "@/components/user/ImageBlock";
import AuthorCard from "@/components/user/AuthorCard";
import PremiumBuyButton from "@/components/user/PremiumBuyButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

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
  const url = `https://atribot.in/projects/${category}/${slug}`;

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
      id: 'watch-video',
      title: 'Watch Video',
      content: project.youtubeId ? (
        <div className="mt-6 not-prose">
          <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-gray-100 shadow-lg bg-gray-50 aspect-video ring-1 ring-black/5">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      ) : null,
      icon: Video,
    },
    { 
      id: 'knowledge-required', 
      title: 'Knowledge Required', 
      content: project.resolvedKnowledge && project.resolvedKnowledge.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 mt-6 not-prose">
          {project.resolvedKnowledge.map((tut: any) => (
            <Link 
              key={tut.id} 
              href={`/tutorials/${tut.categorySlug || 'uncategorized'}/${tut.slug}`}
              className="group block bg-white border border-gray-100 rounded-2xl p-5 transition-all hover:border-green-100 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >
              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center w-fit px-2.5 py-0.5 bg-green-50 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-100/50">
                  {tut.category?.name || 'tutorial'}
                </div>
                <h4 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors leading-tight m-0">
                  {tut.title}
                </h4>
                {tut.excerpt && (
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mt-1 mb-0">
                    {tut.excerpt}
                  </p>
                )}
                <div className="flex items-center gap-1.5 text-green-600 text-[10px] font-black uppercase tracking-widest mt-3 group-hover:gap-2 transition-all">
                  <span>Start Learning</span>
                  <ArrowRight className="h-3.5 w-3.5" />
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
        <div className="space-y-4 mt-6 not-prose">
          {project.resolvedCircuits.map((item: any, idx: number) => {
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
      ) : (project.circuitDiagram && !project.circuitDiagram.startsWith('[') ? project.circuitDiagram : null), 
      icon: Zap 
    },
    { 
      id: 'code-explanation', 
      title: 'Source Code', 
      content: project.resolvedCode && project.resolvedCode.length > 0 ? (
        <div className="space-y-4 mt-6 not-prose">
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
        "item": "https://atribot.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": "https://atribot.in/projects"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.category?.name,
        "item": `https://atribot.in/projects/${categorySlug}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": project.title,
        "item": `https://atribot.in/projects/${categorySlug}/${slug}`
      }
    ]
  };

  return (
    <div className="bg-white min-h-screen">
      <JsonLd data={breadcrumbSchema} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[14px] md:text-[15px] lg:text-[16px] text-gray-500 mb-6">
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
                {project.title}
              </h1>

              {project.featuredImage && (
                <div className="mb-8 group relative">
                  <div className="relative overflow-hidden rounded-xl shadow-lg border border-gray-100 aspect-video">
                    <Image
                      src={project.featuredImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700"
                      priority
                    />
                  </div>
                </div>
              )}

              <div className="mb-8 flex flex-wrap items-center gap-3">
                {project.isPaid ? (
                  <>
                    <Badge className="bg-purple-600 hover:bg-purple-600 text-white px-4 py-1.5 text-xs font-black uppercase tracking-widest">
                      <Crown className="mr-1.5 h-3.5 w-3.5" /> Premium
                    </Badge>
                    <span className="inline-flex items-center px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-extrabold border border-purple-200">
                      ₹{Number(project.price || 0).toLocaleString()}
                    </span>
                  </>
                ) : (
                  <Badge className="bg-green-600 hover:bg-green-600 text-white px-4 py-1.5 text-xs font-black uppercase tracking-widest">
                    <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Free
                  </Badge>
                )}
                {project.purchased && project.isPaid && (
                  <Badge className="bg-blue-600 hover:bg-blue-600 text-white px-4 py-1.5 text-xs font-black uppercase tracking-widest">
                    Unlocked
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-8 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                {project.author && (
                  <Link 
                    href={`/authors/${project.author.slug}`}
                    className="flex items-center gap-3 group flex-shrink-0"
                  >
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl ring-2 ring-gray-50 group-hover:ring-blue-100 transition-all">
                      {project.author.avatar ? (
                        <Image
                          src={project.author.avatar}
                          alt={project.author.displayName}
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
                        {project.author.displayName}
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
                      {new Date(project.updatedAt).toLocaleDateString('en-US', { 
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
                const isLocked = (
                  project.isPaid && 
                  !project.purchased && 
                  ((section.id === 'circuit-diagram' && project.lockCircuitDiagram) ||
                   (section.id === 'code-explanation' && project.lockSourceCode))
                );

                return (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <div className="flex items-center gap-4 mb-2">
                      <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight">
                        {section.title}
                      </h2>
                      {isLocked && (
                        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200">
                          <Lock className="mr-1 h-3 w-3" /> Premium
                        </Badge>
                      )}
                    </div>
                    <div className={`prose prose-green prose-table:my-0 max-w-none text-[16px] md:text-[17px] lg:text-[18px] text-gray-600 leading-relaxed ${
                      isLocked ? "relative rounded-2xl overflow-hidden border border-purple-100" : ""
                    }`}>
                      <div className={isLocked ? (section.id === 'circuit-diagram' ? "blur-[10px] pointer-events-none select-none" : "select-none [&_pre]:blur-md [&_pre]:pointer-events-none [&_code]:user-select-none [&_button]:pointer-events-none") : ""}>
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
                      {isLocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-md z-10">
                          <div className="relative w-full max-w-sm mx-4 rounded-3xl bg-white/90 backdrop-blur-xl border border-white shadow-2xl shadow-purple-200/50 p-8 text-center space-y-6">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 flex items-center justify-center shadow-xl">
                              <Crown className="h-10 w-10 text-white" />
                            </div>
                            <div className="space-y-3">
                              <h3 className="text-2xl font-extrabold text-gray-900 leading-tight">Premium Project</h3>
                              <p className="text-sm text-gray-500 leading-relaxed">Purchase this project to unlock:</p>
                              <ul className="space-y-2">
                                {project.lockCircuitDiagram && section.id === 'circuit-diagram' && (
                                  <li className="flex items-center justify-center gap-2 text-gray-700 text-sm font-semibold">
                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    Circuit Diagram
                                  </li>
                                )}
                                {project.lockSourceCode && section.id === 'code-explanation' && (
                                  <li className="flex items-center justify-center gap-2 text-gray-700 text-sm font-semibold">
                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    Source Code
                                  </li>
                                )}
                              </ul>
                            </div>
                            <div className="rounded-2xl bg-gradient-to-r from-purple-50 via-blue-50 to-indigo-50 border border-purple-100 p-4">
                              <p className="text-xs uppercase tracking-widest font-black text-gray-400 mb-1">Full Access</p>
                              <p className="text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent">
                                ₹{Number(project.price || 0).toLocaleString()}
                              </p>
                            </div>
                            <PremiumBuyButton
                              projectId={project.id}
                              price={Number(project.price || 0)}
                              projectSlug={project.slug}
                              categorySlug={categorySlug}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </article>

          {/* Right Sidebar: Related Projects */}
          <aside className="lg:block">
            <div className="lg:sticky lg:top-24 mt-10 lg:mt-0">
              <h4 className="text-[14px] md:text-[15px] lg:text-[16px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 px-2">
                RELATED PROJECTS
              </h4>
              <div className="space-y-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/projects/${categorySlug}/${post.slug}`}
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
                        <div className="w-full h-full bg-green-50 flex items-center justify-center">
                          <FolderOpen className="w-8 h-8 text-green-200" />
                        </div>
                      )}
                      <div className="absolute top-1.5 right-1.5">
                        {post.isPaid ? (
                          <span className="inline-flex items-center bg-purple-600 text-white text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded shadow">
                            ₹{Number(post.price || 0).toLocaleString()}
                          </span>
                        ) : (
                          <span className="inline-flex items-center bg-green-600 text-white text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded shadow">
                            Free
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                      <h5 className="text-[14px] font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h5>
                    </div>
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
