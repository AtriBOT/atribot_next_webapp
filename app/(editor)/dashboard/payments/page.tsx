import { getEditorEarningsSummary, getEditorSalesRecords, getEditorProjectPerformance } from "./_actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart3,
  Wallet,
  TrendingUp,
  ShoppingBag,
  CreditCard,
  Users,
  Percent,
  Package,
  ExternalLink,
  IndianRupee,
  FileText,
} from "lucide-react";
import Link from "next/link";

const CREATOR_SHARE = 0.80;
const PLATFORM_SHARE = 0.20;

export const dynamic = "force-dynamic";

export default async function PaymentsDashboardPage() {
  const [summaryResult, salesResult, performanceResult] = await Promise.all([
    getEditorEarningsSummary(),
    getEditorSalesRecords(),
    getEditorProjectPerformance(),
  ]);

  const summary = summaryResult.success && summaryResult.data ? summaryResult.data : {
    totalSales: 0,
    totalRevenue: 0,
    totalEarnings: 0,
    totalPlatformFee: 0,
    totalPurchases: 0,
    averageOrderValue: 0,
  };

  const sales = salesResult.success && salesResult.data ? salesResult.data : [];
  const performance = performanceResult.success && performanceResult.data ? performanceResult.data : [];

  const statCards = [
    {
      title: "Total Earnings",
      value: summary.totalEarnings,
      prefix: "₹",
      description: `Your ${(CREATOR_SHARE * 100).toFixed(0)}% share after platform fees`,
      icon: Wallet,
      color: "from-green-500 to-emerald-600",
      bgLight: "bg-green-50",
      textColor: "text-green-700",
      borderColor: "border-green-100",
    },
    {
      title: "Total Revenue",
      value: summary.totalRevenue,
      prefix: "₹",
      description: "Gross amount from all sales",
      icon: TrendingUp,
      color: "from-blue-500 to-indigo-600",
      bgLight: "bg-blue-50",
      textColor: "text-blue-700",
      borderColor: "border-blue-100",
    },
    {
      title: "Total Purchases",
      value: summary.totalPurchases,
      description: "Number of successful transactions",
      icon: ShoppingBag,
      color: "from-purple-500 to-pink-600",
      bgLight: "bg-purple-50",
      textColor: "text-purple-700",
      borderColor: "border-purple-100",
    },
    {
      title: "Avg Order Value",
      value: summary.averageOrderValue,
      prefix: "₹",
      description: "Average purchase amount",
      icon: CreditCard,
      color: "from-orange-500 to-amber-600",
      bgLight: "bg-orange-50",
      textColor: "text-orange-700",
      borderColor: "border-orange-100",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-200">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Payments & Earnings</h1>
            <p className="text-gray-500">Track your project sales and revenue</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card
            key={stat.title}
            className={`border ${stat.borderColor} shadow-sm overflow-hidden`}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest text-gray-400">
                    {stat.title}
                  </p>
                  <div className="flex items-baseline gap-1">
                    {stat.prefix && (
                      <span className={`text-lg font-bold ${stat.textColor}`}>
                        {stat.prefix}
                      </span>
                    )}
                    <p className="text-3xl font-extrabold text-gray-900">
                      {typeof stat.value === "number" && stat.value % 1 !== 0
                        ? stat.value.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })
                        : Number(stat.value).toLocaleString()}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-xl ${stat.bgLight} flex items-center justify-center`}
                >
                  <stat.icon className={`h-5 w-5 ${stat.textColor}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-100 px-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-600" />
                  Revenue Split
                </CardTitle>
                <CardDescription className="text-sm mt-1">
                  Creator takes {(CREATOR_SHARE * 100).toFixed(0)}%, Platform takes {(PLATFORM_SHARE * 100).toFixed(0)}%
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs font-black px-3 py-1 bg-purple-50 text-purple-700 border-purple-200">
                {CREATOR_SHARE * 100}/{PLATFORM_SHARE * 100} Split
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl p-5 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-green-700">
                    Your Share
                  </p>
                </div>
                <p className="text-xs text-green-600 font-bold mb-1 flex items-center gap-1">
                  <Percent className="h-3 w-3" />
                  {(CREATOR_SHARE * 100).toFixed(0)}%
                </p>
                <p className="text-2xl font-extrabold text-green-900 flex items-baseline gap-1">
                  <span className="text-base">₹</span>
                  {summary.totalEarnings.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-2xl p-5 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-blue-700">
                    Platform Fee
                  </p>
                </div>
                <p className="text-xs text-blue-600 font-bold mb-1 flex items-center gap-1">
                  <Percent className="h-3 w-3" />
                  {(PLATFORM_SHARE * 100).toFixed(0)}%
                </p>
                <p className="text-2xl font-extrabold text-blue-900 flex items-baseline gap-1">
                  <span className="text-base">₹</span>
                  {summary.totalPlatformFee.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div className="rounded-2xl p-5 bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center">
                    <IndianRupee className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-gray-700">
                    Total Revenue
                  </p>
                </div>
                <p className="text-xs text-gray-600 font-bold mb-1">&nbsp;</p>
                <p className="text-2xl font-extrabold text-gray-900 flex items-baseline gap-1">
                  <span className="text-base">₹</span>
                  {summary.totalRevenue.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>

            <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all"
                style={{ width: `${CREATOR_SHARE * 100}%` }}
              />
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                style={{ width: `${PLATFORM_SHARE * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-bold text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-500" />
                Creator ₹{summary.totalEarnings.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                Platform ₹{summary.totalPlatformFee.toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-100 px-6">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Package className="h-5 w-5 text-orange-600" />
              Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-5">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Unique Projects Sold</span>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-0">
                {summary.totalSales}
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Total Transactions</span>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-0">
                {summary.totalPurchases}
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-600">Monetized Projects</span>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0">
                {performance.filter((p) => p.salesCount > 0).length} of {performance.length}
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-600">Pending Payouts</span>
              <Badge variant="outline" className="border-gray-200 text-gray-600">
                Coming Soon
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="border-b border-gray-100 px-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Project Performance
              </CardTitle>
              <CardDescription className="text-sm mt-1">
                Sales and earnings breakdown by project
              </CardDescription>
            </div>
            <Link href="/dashboard/projects/posts">
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 text-xs font-bold px-3 py-1">
                Manage Projects
              </Badge>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {performance.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
                <Package className="h-8 w-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No projects yet</h3>
              <p className="text-sm text-gray-500 mb-4">
                Create a premium project to start earning
              </p>
              <Link href="/dashboard/projects/posts/new">
                <Badge className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">
                  Create Project
                </Badge>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 border-b border-gray-100 hover:bg-gray-50">
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500">Project</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-right">Sales</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-right">Revenue</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-right">Your Earnings</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {performance.map((p) => (
                    <TableRow key={p.projectId} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-gray-900">
                            {p.projectTitle}
                          </span>
                          {p.salesCount === 0 && (
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-0.5">
                              No sales yet
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <Badge
                          className={
                            p.salesCount > 0
                              ? "bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 font-extrabold"
                              : "bg-gray-100 text-gray-400 hover:bg-gray-100 border-0"
                          }
                        >
                          {p.salesCount}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <span className="text-sm font-bold text-gray-900 flex items-baseline justify-end gap-1">
                          <span className="text-xs text-gray-400">₹</span>
                          {p.revenue.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <span className="text-sm font-extrabold text-green-700 flex items-baseline justify-end gap-1">
                          <span className="text-xs text-green-500">₹</span>
                          {p.earnings.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        {p.categorySlug && (
                          <Link
                            href={`/projects/${p.categorySlug}/${p.projectSlug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
                          >
                            View
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="border-b border-gray-100 px-6">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-purple-600" />
            <CardTitle className="text-lg font-bold">Recent Transactions</CardTitle>
          </div>
          <CardDescription className="text-sm mt-1">
            History of all purchases and payments
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {sales.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
                <CreditCard className="h-8 w-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No transactions yet</h3>
              <p className="text-sm text-gray-500">
                Your sales transactions will appear here
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 border-b border-gray-100 hover:bg-gray-50">
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500">Date</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500">Project</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500">Buyer</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-right">Amount</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-right">Your Share</TableHead>
                    <TableHead className="px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sales.map((sale) => (
                    <TableRow key={sale.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900">
                            {new Date(sale.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium">
                            {new Date(sale.createdAt).toLocaleTimeString("en-US", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <span className="text-sm font-bold text-gray-900">
                          {sale.projectTitle}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900">
                            {sale.buyerName || "Anonymous Buyer"}
                          </span>
                          {sale.buyerEmail && (
                            <span className="text-[10px] text-gray-400 truncate max-w-[180px]">
                              {sale.buyerEmail}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <span className="text-sm font-bold text-gray-900 flex items-baseline justify-end gap-1">
                          <span className="text-xs text-gray-400">₹</span>
                          {sale.amount.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <span className="text-sm font-extrabold text-green-700 flex items-baseline justify-end gap-1">
                          <span className="text-xs text-green-500">+₹</span>
                          {sale.creatorEarning.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-center">
                        {sale.status === "paid" ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0 font-bold">
                            Paid
                          </Badge>
                        ) : sale.status === "pending" ? (
                          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-0 font-bold">
                            Pending
                          </Badge>
                        ) : sale.status === "failed" ? (
                          <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-0 font-bold">
                            Failed
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="font-bold">
                            {sale.status}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
