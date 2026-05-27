import { getComponentBySlug, getRelatedComponentsByCategory } from "../../../(editor)/dashboard/components/_actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Tag, Cpu, Info, List, Settings, Zap, CheckCircle2, LayoutGrid, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const result = await getComponentBySlug(resolvedParams.slug);

  if (!result.success || !result.data) {
    notFound();
  }

  const article = result.data;
  
  // Fetch related posts if categoryId exists
  let relatedPosts: any[] = [];
  if (article.categoryId) {
    const relatedResult = await getRelatedComponentsByCategory(article.categoryId, article.id);
    if (relatedResult.success) {
      relatedPosts = relatedResult.data || [];
    }
  }

  const sections = [
    { id: "intro", title: "Introduction", icon: Info, content: article.introduction },
    { id: "parts", title: "Main Parts", icon: LayoutGrid, content: article.mainParts },
    { id: "pinout", title: "Pinout Details", icon: List, content: article.pinout },
    { id: "specs", title: "Specifications", icon: Settings, content: article.specifications },
    { id: "principle", title: "Working Principle", icon: Zap, content: article.workingPrinciple },
    { id: "advantages", title: "Advantages & Disadvantages", icon: CheckCircle2, content: article.advantageDisadvantage },
    { id: "apps", title: "Applications", icon: Cpu, content: article.applications },
  ].filter(section => section.content && section.content !== "<p></p>" && section.content !== "");

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Header */}
      <div className="bg-white border-b border-gray-200 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/articles">
            <Button variant="ghost" className="mb-6 -ml-2 text-gray-500 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Components
            </Button>
          </Link>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Component Guide
                </span>
                <span className="text-gray-300">•</span>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {new Date(article.createdAt).toLocaleDateString()}
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                {article.title}
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {article.excerpt || "A comprehensive guide to understanding the features, pinout, and applications of this hardware component."}
              </p>
            </div>

            <div className="w-full lg:w-96 shrink-0">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                {article.featuredImage ? (
                  <Image
                    src={article.featuredImage}
                    alt={article.title}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-blue-50 flex items-center justify-center">
                    <BookOpen className="w-20 h-20 text-blue-200" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - 3 Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Sticky Sidebar Navigation (TOC) */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 space-y-2">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <List className="w-4 h-4" />
                  On this page
                </h4>
                <div className="space-y-1">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                    >
                      <section.icon className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                      {section.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Center Column: Article Content Sections */}
          <div className="lg:col-span-6 space-y-12">
            {sections.length > 0 ? (
              sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 scroll-mt-24 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-blue-50 p-3 rounded-2xl">
                      <section.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>

                  <div 
                    className="prose prose-blue prose-lg max-w-none prose-headings:font-bold prose-a:text-blue-600 prose-img:rounded-2xl prose-img:shadow-lg"
                    dangerouslySetInnerHTML={{ __html: section.content || "" }}
                  />
                </section>
              ))
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
                <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  Content for this article is being updated. Please check back later.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Related Posts */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Related Components
                </h4>
                
                {relatedPosts.length > 0 ? (
                  <div className="space-y-6">
                    {relatedPosts.map((post) => (
                      <Link key={post.id} href={`/components/${post.slug}`} className="group block">
                        <div className="relative aspect-video rounded-xl overflow-hidden mb-3 border border-gray-100">
                          {post.featuredImage ? (
                            <Image
                              src={post.featuredImage}
                              alt={post.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                              <BookOpen className="w-8 h-8 text-gray-200" />
                            </div>
                          )}
                        </div>
                        <h5 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                          {post.title}
                        </h5>
                        <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No related components found.</p>
                )}
                
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <Link href="/articles">
                    <Button variant="outline" className="w-full justify-between text-blue-600 border-blue-100 hover:bg-blue-50 rounded-xl">
                      View all components
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Newsletter or CTA Card */}
              <div className="bg-blue-600 rounded-2xl p-6 shadow-lg text-white">
                <h4 className="font-bold text-lg mb-2">Need Help?</h4>
                <p className="text-blue-100 text-sm mb-4">
                  Join our community to get help with your projects and components.
                </p>
                <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-bold">
                  Join Community
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
