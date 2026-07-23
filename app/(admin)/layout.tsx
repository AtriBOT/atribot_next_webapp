"use client";

import Link from "next/link";
import { 
  LayoutDashboard, 
  FileText, 
  GraduationCap, 
  Package, 
  Users, 
  MessageSquare, 
  Settings,
  Menu,
  Key,
  X,
  LogOut,
  BookOpen,
  Rocket,
  Cpu,
  TableProperties,
  User,
  Gamepad2,
  Tag,
  Award,
  FolderOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { UserButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUserByClerkId } from "./admin/users/_actions";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [dbUser, setDbUser] = useState<any>(null);
  const [checkingRole, setCheckingRole] = useState(true);
  const ALLOWED_ADMIN_IDS = ['user_3DUbGOnsj2vzdCDEfr86msi6wWo', 'user_3Gt2zpsdBU6e1vT7q7ejoDi3M30'];

  useEffect(() => {
    async function checkRole() {
      if (!isLoaded) return;

      if (!user) {
        router.push("/");
        return;
      }

      // Super admin bypass
      if (ALLOWED_ADMIN_IDS.includes(user.id)) {
        setDbUser({ role: 'admin' });
        setCheckingRole(false);
        return;
      }

      const result = await getUserByClerkId(user.id);
      if (result.success && result.data) {
        const role = result.data.role;
        if (role === 'admin' || role === 'editor') {
          setDbUser(result.data);
        } else {
          router.push("/");
        }
      } else {
        router.push("/");
      }
      setCheckingRole(false);
    }

    checkRole();
  }, [isLoaded, user, router]);

  if (!isLoaded || checkingRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user || !dbUser) {
    return null;
  }

  const allNavigation = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard, roles: ['admin', 'editor'] },
    { name: "Tutorials", href: "/admin/tutorials", icon: BookOpen, roles: ['admin'] },
    { name: "Projects", href: "/admin/projects", icon: Rocket, roles: ['admin'] },
    { name: "Components", href: "/admin/components", icon: Cpu, roles: ['admin'] },
    { name: "Simulations", href: "/admin/simulations", icon: Gamepad2, roles: ['admin'] },
    { name: "Posts Tables", href: "/admin/posts-tables", icon: TableProperties, roles: ['admin'] },
    { name: "Courses", href: "/admin/courses", icon: GraduationCap, roles: ['admin', 'editor'] },
    { name: "Store", href: "/admin/store", icon: Package, roles: ['admin', 'editor'] },
    { name: "License Keys", href: "/admin/licenses", icon: Key, roles: ['admin'] },
    { name: "Student Projects", href: "/admin/student-projects", icon: FolderOpen, roles: ['admin'] },
    { name: "Badges", href: "/admin/badges", icon: Award, roles: ['admin'] },
    { name: "Users", href: "/admin/users", icon: Users, roles: ['admin'] },
    { name: "Contact Us", href: "/admin/contact", icon: MessageSquare, roles: ['admin', 'editor'] },
    { name: "Profile", href: "/admin/profile", icon: User, roles: ['admin'] },
    { name: "Settings", href: "/admin/settings", icon: Settings, roles: ['admin'] },
  ];

  const navigation = allNavigation.filter(item => 
    ALLOWED_ADMIN_IDS.includes(user.id) || item.roles.includes(dbUser.role)
  );

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 flex-col bg-white border-r">
        <div className="p-6 border-b">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl font-orbitron">Atri<span className="text-blue-600">BOT</span></span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center gap-3 px-3 py-2">
            <UserButton />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Admin'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {user.emailAddresses[0]?.emailAddress || 'admin@atribot.in'}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 bg-white border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="p-6 border-b">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">A</span>
                  </div>
                  <span className="font-bold text-xl">Atri<span className="text-blue-600">BOT</span></span>
                </Link>
              </div>
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="p-4 border-t">
                <div className="flex items-center gap-3 px-3 py-2">
                  <UserButton />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Admin'}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {user.emailAddresses[0]?.emailAddress || 'admin@atribot.in'}
                    </p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-lg">Atri<span className="text-blue-600">BOT</span></span>
          </Link>
          <UserButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="lg:ml-64">
        <div className="p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
