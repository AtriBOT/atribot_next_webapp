import { getDashboardStats, getRecentPosts, RecentPost, DashboardStats } from "./_actions";
import Link from "next/link";

export default async function Dashboard() { 
  const statsResponse = await getDashboardStats();
  const recentPostsResponse = await getRecentPosts();

  const statsData: DashboardStats = statsResponse.success && statsResponse.data 
    ? statsResponse.data 
    : { totalPosts: 0, categories: 0, tutorials: 0, projects: 0, components: 0 };
    
  const recentPosts: RecentPost[] = recentPostsResponse.success && recentPostsResponse.data 
    ? recentPostsResponse.data 
    : [];

  const stats = [ 
    { label: "Total Posts", value: statsData.totalPosts.toString(), change: "All types" }, 
    { label: "Tutorials", value: statsData.tutorials.toString(), change: "Published & Drafts" }, 
    { label: "Projects", value: statsData.projects.toString(), change: "Published & Drafts" }, 
    { label: "Categories", value: statsData.categories.toString(), change: "Global" }, 
  ]; 
 
  return ( 
    <div className="space-y-8"> 
      <div> 
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1> 
        <p className="mt-1 text-sm text-gray-500">Welcome back! Here's what's happening with Atribot today.</p> 
      </div> 
 
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"> 
        {stats.map((stat) => ( 
          <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"> 
            <p className="text-sm font-medium text-gray-500">{stat.label}</p> 
            <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p> 
            <p className="mt-2 text-xs font-medium text-blue-600">{stat.change}</p> 
          </div> 
        ))} 
      </div> 
 
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2"> 
        <div className="rounded-xl border border-gray-200 bg-white p-6"> 
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h3> 
          <div className="space-y-4"> 
            {recentPosts.length > 0 ? (
              recentPosts.map((post) => ( 
                <div key={`${post.type}-${post.id}`} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0"> 
                  <div> 
                    <p className="text-sm font-medium text-gray-900">{post.title}</p> 
                    <p className="text-xs text-gray-500">
                      {post.type} • {new Date(post.createdAt).toLocaleDateString()}
                    </p> 
                  </div> 
                  <Link 
                    href={`/dashboard/${post.type.toLowerCase()}s/posts/edit/${post.id}`}
                    className="text-sm font-medium text-blue-600 hover:text-blue-500"
                  >
                    Edit
                  </Link> 
                </div> 
              ))
            ) : (
              <p className="text-sm text-gray-500 py-4">No posts found yet.</p>
            )} 
          </div> 
        </div> 
 
        <div className="rounded-xl border border-gray-200 bg-white p-6"> 
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3> 
          <div className="grid grid-cols-2 gap-4"> 
            <Link 
              href="/dashboard/tutorials/posts/new"
              className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-4 transition-colors hover:border-blue-400 hover:bg-blue-50"
            > 
              <div className="text-sm font-medium text-gray-900">New Tutorial</div> 
            </Link> 
            <Link 
              href="/dashboard/projects/posts/new"
              className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-4 transition-colors hover:border-blue-400 hover:bg-blue-50"
            > 
              <div className="text-sm font-medium text-gray-900">New Project</div> 
            </Link> 
            <Link 
              href="/dashboard/components/posts/new"
              className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-4 transition-colors hover:border-blue-400 hover:bg-blue-50"
            > 
              <div className="text-sm font-medium text-gray-900">New Component</div> 
            </Link> 
            <Link 
              href="/dashboard/profile"
              className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-4 transition-colors hover:border-blue-400 hover:bg-blue-50"
            > 
              <div className="text-sm font-medium text-gray-900">Update Profile</div> 
            </Link> 
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}
