import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  Package, 
  Users, 
  MessageSquare,
  ArrowUpRight,
  TrendingUp
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      name: "Total Articles",
      value: "24",
      change: "+4 this month",
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      name: "Total Kits",
      value: "12",
      change: "+2 this month",
      icon: Package,
      color: "bg-green-500",
    },
    {
      name: "Total Users",
      value: "1,234",
      change: "+156 this month",
      icon: Users,
      color: "bg-purple-500",
    },
    {
      name: "Total Inquiries",
      value: "89",
      change: "+23 this month",
      icon: MessageSquare,
      color: "bg-orange-500",
    },
  ];

  const recentInquiries = [
    { id: 1, name: "John Doe", email: "john@example.com", subject: "Robotics Kit Inquiry", date: "2 hours ago", status: "pending" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", subject: "Course Information", date: "5 hours ago", status: "pending" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", subject: "Partnership Opportunity", date: "1 day ago", status: "read" },
    { id: 4, name: "Sarah Wilson", email: "sarah@example.com", subject: "Technical Support", date: "2 days ago", status: "resolved" },
  ];

  const recentArticles = [
    { id: 1, title: "Getting Started with Robotics", category: "Beginner", status: "published", date: "2 days ago" },
    { id: 2, title: "Advanced Sensor Integration", category: "Advanced", status: "published", date: "3 days ago" },
    { id: 3, title: "Building Your First Robot Arm", category: "Intermediate", status: "draft", date: "5 days ago" },
    { id: 4, title: "Introduction to AI in Robotics", category: "Beginner", status: "published", date: "1 week ago" },
  ];

  const quickActions = [
    { name: "Create Article", href: "/admin/articles/new", description: "Add a new article" },
    { name: "Add Course", href: "/admin/courses/new", description: "Create a new course" },
    { name: "Add Kit", href: "/admin/store/new", description: "List a new kit" },
    { name: "View Inquiries", href: "/admin/contact", description: "Check messages" },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here's what's happening with your platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {stat.change}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <a
                key={action.name}
                href={action.href}
                className="flex items-center gap-3 p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <ArrowUpRight className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{action.name}</p>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInquiries.map((inquiry) => (
                <div key={inquiry.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-600 font-medium">
                      {inquiry.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{inquiry.name}</p>
                    <p className="text-sm text-gray-500 truncate">{inquiry.subject}</p>
                    <p className="text-xs text-gray-400 mt-1">{inquiry.date}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    inquiry.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    inquiry.status === 'read' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {inquiry.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Articles */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Articles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentArticles.map((article) => (
                <div key={article.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{article.title}</p>
                    <p className="text-sm text-gray-500">{article.category}</p>
                    <p className="text-xs text-gray-400 mt-1">{article.date}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    article.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {article.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
