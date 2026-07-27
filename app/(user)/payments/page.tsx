import { getUserPurchaseSummary, getUserPurchases } from "./_actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  ShoppingBag,
  Lock,
  BookOpen,
  Unlock,
  ExternalLink,
  CreditCard,
  Receipt,
  FolderOpen,
  ArrowRight,
  Home,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function UserPaymentsPage() {
  const user = await currentUser();
  if (!user) {
    redirect("/");
  }

  const [summaryResult, purchasesResult] = await Promise.all([
    getUserPurchaseSummary(),
    getUserPurchases(),
  ]);

  const summary = summaryResult.success && summaryResult.data ? summaryResult.data : {
    totalPurchased: 0,
    totalSpent: 0,
    premiumCount: 0,
    unlockedSections: 0,
  };

  const purchases = purchasesResult.success && purchasesResult.data ? purchasesResult.data : [];

  const statCards = [
    {
      title: "Projects Purchased",
      value: summary.totalPurchased,
      description: "Total projects you've bought",
      icon: ShoppingBag,
      bgLight: "bg-blue-50",
      textColor: "text-blue-600",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      title: "Total Spent",
      value: summary.totalSpent,
      prefix: "₹",
      description: "Amount invested in learning",
      icon: Wallet,
      bgLight: "bg-green-50",
      textColor: "text-green-600",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      title: "Premium Access",
      value: summary.premiumCount,
      description: "Paid premium projects",
      icon: Lock,
      bgLight: "bg-purple-50",
      textColor: "text-purple-600",
      gradient: "from-purple-500 to-pink-600",
    },
    {
      title: "Sections Unlocked",
      value: summary.unlockedSections,
      description: "Diagrams & source code",
      icon: Unlock,
      bgLight: "bg-orange-50",
      textColor: "text-orange-600",
      gradient: "from-orange-500 to-amber-600",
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
          <span className="font-medium text-gray-900">My Purchases</span>
        </nav>

        <div className="space-y-2 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-200/50">
              <Receipt className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                My Purchases
              </h1>
              <p className="text-gray-500 text-sm md:text-base">
                Your premium project purchases and payment history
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
              Purchase History
            </h2>
            <Badge variant="outline" className="text-xs font-bold px-3 py-1 bg-blue-50 text-blue-700 border-blue-200">
              {purchases.length} items
            </Badge>
          </div>
          <Link href="/projects">
            <Button variant="outline" size="sm" className="w-full md:w-auto gap-2">
              Browse Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {purchases.length === 0 ? (
          <Card className="border-gray-100 shadow-sm">
            <CardContent className="p-10 md:p-16 text-center">
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-100 flex items-center justify-center mb-6 shadow-inner">
                <CreditCard className="h-12 w-12 text-gray-300" />
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-3">
                No purchases yet
              </h3>
              <p className="text-sm md:text-base text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
                Explore premium projects with detailed circuit diagrams and full source code to level up your robotics journey.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/projects">
                  <Button className="w-full sm:w-auto h-12 md:h-14 text-sm md:text-base font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 shadow-lg shadow-purple-200/50 px-6 md:px-8 rounded-2xl">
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
            {purchases.map((purchase) => (
              <Card
                key={purchase.id}
                className="border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video bg-gray-50 border-b border-gray-100 overflow-hidden">
                  {purchase.projectFeaturedImage ? (
                    <Image
                      src={purchase.projectFeaturedImage}
                      alt={purchase.projectTitle}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 flex items-center justify-center">
                      <FolderOpen className="w-12 h-12 text-purple-200" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-green-600 hover:bg-green-600 text-white shadow-lg text-[10px] md:text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
                      {purchase.status === "paid" ? (
                        <>
                          <Unlock className="mr-1 h-3 w-3" />
                          Unlocked
                        </>
                      ) : (
                        <>
                          <CreditCard className="mr-1 h-3 w-3" />
                          {purchase.status}
                        </>
                      )}
                    </Badge>
                  </div>
                  {purchase.categoryName && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200 shadow-sm">
                        {purchase.categoryName}
                      </Badge>
                    </div>
                  )}
                </div>

                <CardContent className="p-5 flex-1 flex flex-col">
                  <div className="flex-1 space-y-3 mb-4">
                    <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                      {purchase.projectTitle}
                    </h3>

                    {purchase.authorName && (
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="font-black uppercase tracking-widest text-gray-400">By</span>
                        <Link
                          href={purchase.authorSlug ? `/authors/${purchase.authorSlug}` : "#"}
                          className="font-bold text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          {purchase.authorName}
                        </Link>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">
                          Purchased
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                          {new Date(purchase.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">
                          Amount Paid
                        </p>
                        <p className="text-lg font-extrabold text-green-700 flex items-baseline justify-end gap-0.5">
                          <span className="text-xs">₹</span>
                          {Number(purchase.amount).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {purchase.categorySlug && (
                      <Link
                        href={`/projects/${purchase.categorySlug}/${purchase.projectSlug}`}
                        className="block w-full"
                      >
                        <Button className="w-full h-11 rounded-xl text-sm font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-200/50 transition-all group-hover:shadow-lg">
                          View Project
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                    {purchase.razorpayPaymentId && (
                      <div className="flex items-center justify-between text-[10px] text-gray-400 px-1">
                        <span className="font-black uppercase tracking-widest">Payment ID</span>
                        <span className="font-mono font-bold truncate max-w-[160px] ml-2">
                          {purchase.razorpayPaymentId}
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
