import { getPublicAuthorBySlug, getAuthorContent } from "../_actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Globe, User, BookOpen, Rocket, Cpu, Calendar, Clock } from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExpandableBio } from "@/components/user/ExpandableBio";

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
              <div className="absolute -inset-1 "></div>
              <div className="relative h-44 w-44 flex-shrink-0 overflow-hidden rounded-xl border-white shadow-2xl">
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
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
                  {author.displayName}
                </h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 border border-blue-100 shadow-sm text-sm md:text-[15px] lg:text-base font-black uppercase tracking-widest">
                    <BookOpen className="h-3.5 w-3.5" />
                    {totalArticles} Articles
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-gray-600 border border-gray-100 shadow-sm text-sm md:text-[15px] lg:text-base font-black uppercase tracking-widest">
                    <Calendar className="h-3.5 w-3.5" />
                    Joined {new Date(author.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>

              <div className="max-w-2xl">
                <ExpandableBio bio={author.bio || author.shortBio || "Passionate creator sharing knowledge with the community."} />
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
              <h2 className="text-[28px] md:text-[34px] lg:text-[40px] font-bold text-gray-900 tracking-tight mb-2">
                Published Content
              </h2>
              <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium">Browse all tutorials, projects, and components by {author.displayName}.</p>
            </div>
            <TabsList className="bg-transparent p-0 gap-4 overflow-x-auto no-scrollbar flex-nowrap max-w-full justify-start md:justify-center border-none pb-2 h-fit group-data-horizontal/tabs:h-fit">
              <TabsTrigger 
                value="components" 
                className="rounded-2xl px-8 py-3 text-sm font-bold uppercase tracking-wide transition-all h-fit
                  data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-[#3b82f6] data-[state=inactive]:text-[#3b82f6] data-[state=inactive]:hover:bg-[#3b82f6]/10
                  data-[state=active]:bg-[#3b82f6] data-[state=active]:text-white data-[state=active]:border-[#2563eb] data-[state=active]:border-b-4 data-[state=active]:translate-y-[2px] data-[state=active]:active:border-b-0
                  whitespace-nowrap cursor-pointer shadow-none"
              >
                Components ({content?.components?.length || 0})
              </TabsTrigger>
              <TabsTrigger 
                value="tutorials" 
                className="rounded-2xl px-8 py-3 text-sm font-bold uppercase tracking-wide transition-all h-fit
                  data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-[#14b8a6] data-[state=inactive]:text-[#14b8a6] data-[state=inactive]:hover:bg-[#14b8a6]/10
                  data-[state=active]:bg-[#14b8a6] data-[state=active]:text-white data-[state=active]:border-[#0d9488] data-[state=active]:border-b-4 data-[state=active]:translate-y-[2px] data-[state=active]:active:border-b-0
                  whitespace-nowrap cursor-pointer shadow-none"
              >
                Tutorials ({content?.tutorials?.length || 0})
              </TabsTrigger>
              <TabsTrigger 
                value="projects" 
                className="rounded-2xl px-8 py-3 text-sm font-bold uppercase tracking-wide transition-all h-fit
                  data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-[#f97316] data-[state=inactive]:text-[#f97316] data-[state=inactive]:hover:bg-[#f97316]/10
                  data-[state=active]:bg-[#f97316] data-[state=active]:text-white data-[state=active]:border-[#ea580c] data-[state=active]:border-b-4 data-[state=active]:translate-y-[2px] data-[state=active]:active:border-b-0
                  whitespace-nowrap cursor-pointer shadow-none"
              >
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
  const hoverColorClasses = {
    blue: "group-hover:text-blue-600",
    orange: "group-hover:text-orange-600",
    teal: "group-hover:text-teal-600"
  };

  const badgeColorClasses = {
    blue: "text-blue-600",
    orange: "text-orange-600",
    teal: "text-teal-600"
  };

  const iconColorClasses = {
    blue: "text-blue-200",
    orange: "text-orange-200",
    teal: "text-teal-200"
  };

  const href = `/${type}s/${article.categorySlug || 'general'}/${article.slug}`;

  return (
    <Link 
      href={href}
      className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-gray-50">
        {article.featuredImage ? (
          <Image
            src={article.featuredImage}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${iconColorClasses[color]}`}>
            {type === 'tutorial' && <BookOpen className="w-12 h-12" />}
            {type === 'project' && <Rocket className="w-12 h-12" />}
            {type === 'component' && <Cpu className="w-12 h-12" />}
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className={`bg-white/95 backdrop-blur-md ${badgeColorClasses[color]} text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm w-fit`}>
            {article.categoryName || 'General'}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {new Date(article.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>

        <h3 className={`text-xl font-bold text-gray-900 mb-3 ${hoverColorClasses[color]} transition-colors line-clamp-2`}>
          {article.title}
        </h3>
        
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
          {article.excerpt || `Explore this ${type} to learn more about robotics and electronics.`}
        </p>
      </div>
    </Link>
  );
}

function EmptyState({ icon: Icon, message }: { icon: any, message: string }) {
  return (
    <div className="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
      <div className="bg-white w-24 h-24 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-center mx-auto mb-8">
        <Icon className="w-10 h-10 text-gray-300" />
      </div>
      <h3 className="text-2xl md:text-[28px] lg:text-[32px] font-bold text-gray-900 mb-3 tracking-tight">{message}</h3>
      <p className="text-base md:text-[17px] lg:text-lg text-gray-500 font-medium">This author hasn't shared any content in this category yet.</p>
    </div>
  );
}
