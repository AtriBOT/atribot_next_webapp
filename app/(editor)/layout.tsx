"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Users, 
  Layers, 
  MessageSquare, 
  HelpCircle, 
  LogOut, 
  ChevronDown, 
  BookOpen, 
  Cpu, 
  Rocket, 
  TableProperties, 
  Wrench, 
  Monitor,
  Menu,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { UserButton, useUser, SignOutButton } from "@clerk/nextjs";
import { getUserByClerkId } from "../(admin)/admin/users/_actions";
import { ImageKitProvider } from "@imagekit/next";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { 
    icon: TableProperties, 
    label: "Posts Tables", 
    href: "/dashboard/posts-tables", 
    subItems: [ 
      { icon: Cpu, label: "Components", href: "/dashboard/posts-tables/components" }, 
      { icon: Wrench, label: "Tools", href: "/dashboard/posts-tables/tools" }, 
      { icon: Monitor, label: "Software", href: "/dashboard/posts-tables/software" }, 
    ] 
  }, 
   { 
    icon: Cpu, 
    label: "Components", 
    href: "/dashboard/components", 
    subItems: [ 
      { icon: FileText, label: "All Components", href: "/dashboard/components/posts" }, 
      { icon: Layers, label: "Categories", href: "/dashboard/components/categories" }, 
    ] 
  }, 
  { 
    icon: BookOpen, 
    label: "Tutorials", 
    href: "/dashboard/tutorials", 
    subItems: [ 
      { icon: FileText, label: "All Posts", href: "/dashboard/tutorials/posts" }, 
      { icon: Layers, label: "Categories", href: "/dashboard/tutorials/categories" }, 
    ] 
  }, 
 
  { 
    icon: Rocket, 
    label: "Projects", 
    href: "/dashboard/projects", 
    subItems: [ 
      { icon: FileText, label: "All Projects", href: "/dashboard/projects/posts" }, 
      { icon: Layers, label: "Categories", href: "/dashboard/projects/categories" }, 
    ] 
  }, 
];


export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [dbUser, setDbUser] = useState<any>(null);
  const [checkingRole, setCheckingRole] = useState(true);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>("Tutorials");

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  useEffect(() => {
    async function checkRole() {
      if (!isLoaded) return;

      if (!user) {
        router.push("/");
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

  const SidebarContent = () => (
    <div className="flex h-full flex-col px-3 py-4">
      {/* Logo */}
    <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl">Atri<span className="text-blue-600">BOT</span></span>
          </Link>

      {/* Main Menu */}
      <div className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
        {menuItems.map((item) => (
          <div key={item.label}>
            {item.subItems ? (
              <div>
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname.startsWith(item.href)
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <div className="flex items-center">
                    <item.icon className={cn(
                      "mr-3 h-5 w-5",
                      pathname.startsWith(item.href) ? "text-blue-600" : "text-gray-400"
                    )} />
                    {item.label}
                  </div>
                  <ChevronDown className={cn(
                    "h-4 w-4 transition-transform",
                    openSubmenu === item.label ? "rotate-180" : ""
                  )} />
                </button>
                {openSubmenu === item.label && (
                  <div className="mt-1 ml-4 space-y-1 border-l-2 border-blue-50 pl-4">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={cn(
                          "flex items-center rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                          pathname === subItem.href
                            ? "text-blue-600"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                        )}
                      >
                        <subItem.icon className="mr-2 h-4 w-4" />
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <item.icon className={cn(
                  "mr-3 h-5 w-5",
                  pathname === item.href ? "text-blue-600" : "text-gray-400"
                )} />
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* Secondary Menu */}
      <div className="mt-auto space-y-1 border-t border-gray-100 pt-4">
        <SignOutButton>
          <button className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50">
            <LogOut className="mr-3 h-5 w-5 text-red-600" />
            Sign Out
          </button>
        </SignOutButton>
      </div>
    </div>
  );

  return (
    <ImageKitProvider urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || ""}>
      <div className="min-h-screen bg-gray-50">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 flex-col bg-white border-r">
          <SidebarContent />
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
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <Link href="/" className="flex items-center gap-2">
              <Image 
                src="/atribot white and blue  logo.png" 
                alt="Atribot Logo" 
                width={100} 
                height={32} 
                className="h-6 w-auto"
              />
            </Link>
            <UserButton />
          </div>
        </header>

        {/* Main Content Area */}
        <div className="lg:pl-64 flex flex-col min-h-screen">
          {/* Desktop Header */}
          <header className="hidden lg:flex sticky top-0 z-30 h-16 items-center border-b border-gray-200 bg-white px-8">
            <div className="flex flex-1 items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">Editor Dashboard</h2>
              <div className="flex items-center gap-4">
                <button className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200">
                  <span className="sr-only">Notifications</span>
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                </button>
                <div className="h-8 w-8 rounded-full">
                  <UserButton />
                </div>
              </div>
            </div>
          </header>

          <main className="p-4 lg:p-8 flex-1">
            {children}
          </main>
        </div>
      </div>
    </ImageKitProvider>
  );
}
