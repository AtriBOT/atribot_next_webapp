import { getPublicAuthorBySlug, getAuthorContent } from "../_actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Globe, User, BookOpen, Rocket, Cpu, Calendar, Clock, ArrowRight } from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AuthorProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AuthorProfilePage({ params }: AuthorProfilePageProps) {
  const { slug } = await params;

  const authorResult = await getPublicAuthorBySlug(slug);
  if (!authorResult.success || !authorResult.data) {
    notFound();
  }

  const author = authorResult.data;
  const contentResult = await getAuthorContent(author.userId);
  const content = contentResult.success ? contentResult.data : { tutorials: [], projects: [], components: [] };

  const totalArticles = (content?.tutorials?.length || 0) + (content?.projects?.length || 0) + (content?.components?.length || 0);

  return (
    <div className="bg-white min-h-screen">
      {/* Header / Hero Section */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
            <div className="relative h-40 w-40 flex-shrink-0 overflow-hidden rounded-[2.5rem] border-4 border-white shadow-xl">
              {author.avatar ? (
                <Image
                  src={author.avatar}
                  alt={author.displayName}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                  <User className="h-20 w-20" />
                </div>
              )}
            </div>

            <div className="flex-1 text-center md:text-left space-y-6">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight">
                  {author.displayName}
                </h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-500 font-bold uppercase tracking-widest text-xs">
                  <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                    <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                    {totalArticles} Articles
                  </span>
                  <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                    <Calendar className="h-3.5 w-3.5 text-blue-600" />
                    Joined {new Date(author.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>

              <div className="prose prose-lg prose-blue max-w-2xl text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: author.bio || author.shortBio || "" }} />

              <div className="flex items-center justify-center md:justify-start gap-5 text-gray-400">
                {author.website && (
                  <Link href={author.website} target="_blank" className="hover:text-blue-600 transition-all hover:scale-110">
                    <Globe className="h-6 w-6" />
                  </Link>
                )}
                {author.twitter && (
                  <Link href={author.twitter} target="_blank" className="hover:text-[#1DA1F2] transition-all hover:scale-110">
                    <FaTwitter className="h-6 w-6" />
                  </Link>
                )}
                {author.linkedin && (
                  <Link href={author.linkedin} target="_blank" className="hover:text-[#0077B5] transition-all hover:scale-110">
                    <FaLinkedin className="h-6 w-6" />
                  </Link>
                )}
                {author.github && (
                  <Link href={author.github} target="_blank" className="hover:text-[#181717] transition-all hover:scale-110">
                    <FaGithub className="h-6 w-6" />
                  </Link>
                )}
                {author.youtube && (
                  <Link href={author.youtube} target="_blank" className="hover:text-[#FF0000] transition-all hover:scale-110">
                    <FaYoutube className="h-6 w-6" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Tabs defaultValue="tutorials" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-gray-100 pb-6">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase tracking-widest text-sm text-gray-400">
              Published Content
            </h2>
            <TabsList className="bg-gray-100/50 p-1.5 rounded-2xl h-auto flex-wrap">
              <TabsTrigger value="tutorials" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-blue-600 font-bold uppercase tracking-widest text-[10px] transition-all">
                Tutorials ({content?.tutorials?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="projects" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-green-600 font-bold uppercase tracking-widest text-[10px] transition-all">
                Projects ({content?.projects?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="components" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-purple-600 font-bold uppercase tracking-widest text-[10px] transition-all">
                Components ({content?.components?.length || 0})
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="tutorials" className="m-0 focus-visible:outline-none">
            {content?.tutorials && content.tutorials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {content.tutorials.map((tutorial) => (
                  <ArticleCard key={tutorial.id} article={tutorial} type="tutorial" color="blue" />
                ))}
              </div>
            ) : (
              <EmptyState icon={BookOpen} message="No tutorials published yet." />
            )}
          </TabsContent>

          <TabsContent value="projects" className="m-0 focus-visible:outline-none">
            {content?.projects && content.projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {content.projects.map((project) => (
                  <ArticleCard key={project.id} article={project} type="project" color="green" />
                ))}
              </div>
            ) : (
              <EmptyState icon={Rocket} message="No projects published yet." />
            )}
          </TabsContent>

          <TabsContent value="components" className="m-0 focus-visible:outline-none">
            {content?.components && content.components.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {content.components.map((component) => (
                  <ArticleCard key={component.id} article={component} type="component" color="purple" />
                ))}
              </div>
            ) : (
              <EmptyState icon={Cpu} message="No component docs published yet." />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function ArticleCard({ article, type, color }: { article: any, type: string, color: 'blue' | 'green' | 'purple' }) {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-50 border-blue-100 hover:shadow-blue-200 hover:text-blue-600",
    green: "text-green-600 bg-green-50 border-green-100 hover:shadow-green-200 hover:text-green-600",
    purple: "text-purple-600 bg-purple-50 border-purple-100 hover:shadow-purple-200 hover:text-purple-600"
  };

  const href = `/${type}s/${article.categorySlug || 'general'}/${article.slug}`;

  return (
    <div className="group bg-white rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        {article.featuredImage ? (
          <Image
            src={article.featuredImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className={`w-full h-full ${article.color === 'green' ? 'bg-green-50' : article.color === 'purple' ? 'bg-purple-50' : 'bg-blue-50'} flex items-center justify-center`}>
            {type === 'tutorial' && <BookOpen className="w-12 h-12 text-blue-200" />}
            {type === 'project' && <Rocket className="w-12 h-12 text-green-200" />}
            {type === 'component' && <Cpu className="w-12 h-12 text-purple-200" />}
          </div>
        )}
        <div className="absolute top-4 left-4">
          <Badge variant="outline" className="bg-white/90 backdrop-blur-md text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm border-0">
            {article.categoryName || 'General'}
          </Badge>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {new Date(article.createdAt).toLocaleDateString()}
          </div>
        </div>

        <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug tracking-tight">
          {article.title}
        </h3>

        <p className="text-gray-500 text-sm mb-8 line-clamp-2 flex-1 leading-relaxed">
          {article.excerpt || "Read more about this article on our platform."}
        </p>

        <Link href={href} className="mt-auto">
          <Button className={`w-full h-14 bg-gray-50 hover:bg-white text-gray-900 border border-gray-100 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group/btn font-black uppercase tracking-widest text-[11px] shadow-none hover:shadow-xl ${colorClasses[color as keyof typeof colorClasses]}`}>
            Read {type}
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, message }: { icon: any, message: string }) {
  return (
    <div className="text-center py-24 bg-gray-50/50 rounded-[3rem] border-2 border-dashed border-gray-100">
      <div className="bg-white w-20 h-20 rounded-3xl shadow-sm border border-gray-50 flex items-center justify-center mx-auto mb-6">
        <Icon className="w-10 h-10 text-gray-200" />
      </div>
      <h3 className="text-xl font-black text-gray-900 mb-2 tracking-tight uppercase tracking-widest text-sm text-gray-400">{message}</h3>
    </div>
  );
}
