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
      <div className="relative overflow-hidden bg-white pt-16 pb-8">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-60 translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
            {/* Avatar with glow effect */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative h-44 w-44 flex-shrink-0 overflow-hidden rounded-[2.2rem] border-4 border-white shadow-2xl">
                {author.avatar ? (
                  <Image
                    src={author.avatar}
                    alt={author.displayName}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gray-50 text-gray-300">
                    <User className="h-24 w-24" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
                  {author.displayName}
                </h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 border border-blue-100 shadow-sm text-xs font-black uppercase tracking-widest">
                    <BookOpen className="h-3.5 w-3.5" />
                    {totalArticles} Articles
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-gray-600 border border-gray-100 shadow-sm text-xs font-black uppercase tracking-widest">
                    <Calendar className="h-3.5 w-3.5" />
                    Joined {new Date(author.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>

              <div className="max-w-2xl">
                <div 
                  className="text-lg md:text-xl text-gray-500 leading-relaxed font-medium" 
                  dangerouslySetInnerHTML={{ __html: author.bio || author.shortBio || "Passionate creator sharing knowledge with the community." }} 
                />
              </div>

              <div className="flex items-center justify-center md:justify-start gap-6">
                {author.website && (
                  <Link href={author.website} target="_blank" className="p-3 rounded-2xl bg-white shadow-sm border border-gray-100 text-gray-400 hover:text-blue-600 hover:border-blue-100 hover:shadow-md transition-all hover:-translate-y-1">
                    <Globe className="h-6 w-6" />
                  </Link>
                )}
                {author.twitter && (
                  <Link href={author.twitter} target="_blank" className="p-3 rounded-2xl bg-white shadow-sm border border-gray-100 text-gray-400 hover:text-[#1DA1F2] hover:border-blue-100 hover:shadow-md transition-all hover:-translate-y-1">
                    <FaTwitter className="h-6 w-6" />
                  </Link>
                )}
                {author.linkedin && (
                  <Link href={author.linkedin} target="_blank" className="p-3 rounded-2xl bg-white shadow-sm border border-gray-100 text-gray-400 hover:text-[#0077B5] hover:border-blue-100 hover:shadow-md transition-all hover:-translate-y-1">
                    <FaLinkedin className="h-6 w-6" />
                  </Link>
                )}
                {author.github && (
                  <Link href={author.github} target="_blank" className="p-3 rounded-2xl bg-white shadow-sm border border-gray-100 text-gray-400 hover:text-[#181717] hover:border-gray-900 hover:shadow-md transition-all hover:-translate-y-1">
                    <FaGithub className="h-6 w-6" />
                  </Link>
                )}
                {author.youtube && (
                  <Link href={author.youtube} target="_blank" className="p-3 rounded-2xl bg-white shadow-sm border border-gray-100 text-gray-400 hover:text-[#FF0000] hover:border-red-100 hover:shadow-md transition-all hover:-translate-y-1">
                    <FaYoutube className="h-6 w-6" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Tabs defaultValue="tutorials" className="space-y-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-gray-100">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
                Published Content
              </h2>
              <p className="text-gray-500 font-medium">Browse all tutorials, projects, and components by {author.displayName}.</p>
            </div>
            <TabsList className="bg-gray-50 p-1.5 rounded-2xl h-auto border border-gray-100">
             
               <TabsTrigger value="components" className="rounded-xl px-8 py-3 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-blue-600 font-bold uppercase tracking-widest text-[11px] transition-all">
                Components ({content?.components?.length || 0})
              </TabsTrigger>
               <TabsTrigger value="tutorials" className="rounded-xl px-8 py-3 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-teal-600 font-bold uppercase tracking-widest text-[11px] transition-all">
                Tutorials ({content?.tutorials?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="projects" className="rounded-xl px-8 py-3 data-[state=active]:bg-white data-[state=active]:shadow-xl data-[state=active]:text-orange-600 font-bold uppercase tracking-widest text-[11px] transition-all">
                Projects ({content?.projects?.length || 0})
              </TabsTrigger>
            
            </TabsList>
          </div>

          <TabsContent value="tutorials" className="m-0 focus-visible:outline-none">
            {content?.tutorials && content.tutorials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {content.tutorials.map((tutorial) => (
                  <ArticleCard key={tutorial.id} article={tutorial} type="tutorial" color="teal" />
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
                  <ArticleCard key={project.id} article={project} type="project" color="orange" />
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
                  <ArticleCard key={component.id} article={component} type="component" color="blue" />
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

function ArticleCard({ article, type, color }: { article: any, type: string, color: 'blue' | 'orange' | 'teal' }) {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-50 border-blue-100",
    orange: "text-orange-600 bg-orange-50 border-orange-100",
    teal: "text-teal-600 bg-teal-50 border-teal-100"
  };

  const hoverColorClasses = {
    blue: "group-hover:text-blue-600",
    orange: "group-hover:text-orange-600",
    teal: "group-hover:text-teal-600"
  };

  const href = `/${type}s/${article.categorySlug || 'general'}/${article.slug}`;

  return (
    <div className="group bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className="relative aspect-video overflow-hidden">
        {article.featuredImage ? (
          <Image
            src={article.featuredImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className={`w-full h-full ${color === 'orange' ? 'bg-orange-50' : color === 'teal' ? 'bg-teal-50' : 'bg-blue-50'} flex items-center justify-center`}>
            {type === 'tutorial' && <BookOpen className="w-12 h-12 text-teal-200" />}
            {type === 'project' && <Rocket className="w-12 h-12 text-orange-200" />}
            {type === 'component' && <Cpu className="w-12 h-12 text-blue-200" />}
          </div>
        )}
        <div className="absolute top-5 left-5">
          <Badge variant="outline" className="bg-white/90 backdrop-blur-md text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm border-0 text-gray-900">
            {article.categoryName || 'General'}
          </Badge>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

        <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${hoverColorClasses[color]} transition-colors line-clamp-2 leading-tight tracking-tight`}>
          {article.title}
        </h3>
        


        <p className="text-gray-500 text-base mb-8 line-clamp-2 flex-1 leading-relaxed">
          {article.excerpt || `Explore this ${type} to learn more about robotics and electronics.`}
        </p>

        <Link href={href} className="mt-auto">
          <Button variant="blue" className={`w-full h-14 bg-gray-50 hover:bg-white rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-[11px] border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 group/btn ${colorClasses[color]}`}>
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
    <div className="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
      <div className="bg-white w-24 h-24 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-center mx-auto mb-8">
        <Icon className="w-10 h-10 text-gray-300" />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">{message}</h3>
      <p className="text-gray-500 font-medium">This author hasn't shared any content in this category yet.</p>
    </div>
  );
}
