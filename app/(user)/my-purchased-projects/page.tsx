import { getPurchasedProjectsLibrary, getPurchasedLibraryStats } from "./_actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  BookOpen,
  Unlock,
  ExternalLink,
  FolderOpen,
  ArrowRight,
  Home,
  ChevronRight,
  Zap,
  Code,
  Library,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function MyPurchasedProjectsPage() {
  const user = await currentUser();
  if (!user) {
    redirect("/");
  }

  const [statsResult, projectsResult] = await Promise.all([
    getPurchasedLibraryStats(),
    getPurchasedProjectsLibrary(),
  ]);

  const stats = statsResult.success && statsResult.data ? statsResult.data : {
    totalProjects: 0,
    totalSpent: 0,
    unlockedDiagrams: 0,
    unlockedCodeRepos: 0,
    totalSavings: 0,
  };

  const purchasedProjects = projectsResult.success && projectsResult.data ? projectsResult.data : [];

  const statCards = [
    {
      title: "Projects Owned",
      value: stats.totalProjects,
      description: "Total projects in your library",
      icon: BookOpen,
      bgLight: "bg-blue-50",
      textColor: "text-blue-600",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      title: "Total Invested",
      value: stats.totalSpent,
      prefix: "₹",
      description: "Amount invested in learning",
      icon: Wallet,
      bgLight: "bg-green-50",
      textColor: "text-green-600",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      title: "Circuit Diagrams",
      value: stats.unlockedDiagrams,
      description: "Unlocked circuit diagrams",
      icon: Zap,
      bgLight: "bg-orange-50",
      textColor: "text-orange-600",
      gradient: "from-orange-500 to-amber-600",
    },
    {
      title: "Source Code Repos",
      value: stats.unlockedCodeRepos,
      description: "Full source code access",
      icon: Code,
      bgLight: "bg-purple-50",
      textColor: "text-purple-600",
      gradient: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <nav className="flex items-center gap-2 text-[14px] md:text-[15px] lg:text-[16px] text-gray-500 mb-8">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            <Home className="h-4 w-4" />
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-gray-900">My Purchased Projects</span>
        </nav>

        <div className="space-y-2 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-200/50">
              <Library className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                My Projects Library
              </h1>
              <p className="text-gray-500 text-sm md:text-base">
                Premium posts and projects you&apos;ve purchased
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
          {statCards.map((stat) => (
            <Card key={stat.title} className="border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-5 md:p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-gray-400">
                      {stat.title}
                    </p>
                    <div className="flex items-baseline gap-1">
                      {stat.prefix && (
                        <span className={`text-base font-bold ${stat.textColor}`}>
                          {stat.prefix}
                        </span>
                      )}
                      <p className="text-2xl md:text-3xl font-extrabold text-gray-900">
                        {Number(stat.value).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                  <div className={`w-10 h-10 md:w-11 md:h-11 rounded-xl ${stat.bgLight} flex items-center justify-center flex-shrink-0`}>
                    <stat.icon className={`h-5 w-5 ${stat.textColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              Browse Projects
            </h2>
            <Badge variant="outline" className="text-xs font-bold px-3 py-1 bg-blue-50 text-blue-700 border-blue-200">
              {purchasedProjects.length} items
            </Badge>
          </div>
          <Link href="/projects">
            <Button variant="outline" size="sm" className="w-full md:w-auto gap-2">
              Browse Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {purchasedProjects.length === 0 ? (
          <Card className="border-gray-100 shadow-sm">
            <CardContent className="p-10 md:p-16 text-center">
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-100 flex items-center justify-center mb-6 shadow-inner">
                <Library className="h-12 w-12 text-gray-300" />
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-3">
                No purchased projects yet
              </h3>
              <p className="text-sm md:text-base text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
                Explore premium projects with detailed circuit diagrams and full source code to level up your robotics journey.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/projects">
                  <Button className="w-full sm:w-auto h-12 md:h-14 text-sm md:text-base font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 shadow-lg shadow-blue-200/50 px-6 md:px-8 rounded-2xl">
                    Browse Projects
                  </Button>
                </Link>
                <Link href="/become-a-maker">
                  <Button variant="outline" className="w-full sm:w-auto h-12 md:h-14 text-sm md:text-base font-bold rounded-2xl px-6 md:px-8">
                    Become a Maker
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchasedProjects.map((project) => (
              <Card
                key={project.purchaseId}
                className="border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video bg-gray-50 border-b border-gray-100 overflow-hidden">
                  {project.projectFeaturedImage ? (
                    <Image
                      src={project.projectFeaturedImage}
                      alt={project.projectTitle}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
                      <FolderOpen className="w-12 h-12 text-indigo-200" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-600 hover:bg-green-600 text-white shadow-lg text-[10px] md:text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
                      <Unlock className="mr-1 h-3 w-3" />
                      Unlocked
                    </Badge>
                  </div>
                  {project.categoryName && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200 shadow-sm">
                        {project.categoryName}
                      </Badge>
                    </div>
                  )}
                </div>

                <CardContent className="p-5 flex-1 flex flex-col">
                  <div className="flex-1 space-y-3 mb-4">
                    <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                      {project.projectTitle}
                    </h3>

                    {project.authorName && (
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="font-black uppercase tracking-widest text-gray-400">By</span>
                        <Link
                          href={project.authorSlug ? `/authors/${project.authorSlug}` : "#"}
                          className="font-bold text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          {project.authorName}
                        </Link>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">
                          Purchased on
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                          {new Date(project.purchasedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">
                          Paid
                        </p>
                        <p className="text-lg font-extrabold text-green-700 flex items-baseline justify-end gap-0.5">
                          <span className="text-xs">₹</span>
                          {Number(project.purchaseAmount).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {project.categorySlug && (
                      <Link
                        href={`/projects/${project.categorySlug}/${project.projectSlug}`}
                        className="block w-full"
                      >
                        <Button className="w-full h-11 rounded-xl text-sm font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-200/50 transition-all group-hover:shadow-lg">
                          View Project
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                    {project.razorpayPaymentId && (
                      <div className="flex items-center justify-between text-[10px] text-gray-400 px-1">
                        <span className="font-black uppercase tracking-widest">Payment ID</span>
                        <span className="font-mono font-bold truncate max-w-[160px] ml-2">
                          {project.razorpayPaymentId}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
