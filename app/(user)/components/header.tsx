"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Menu, MoreHorizontal, ChevronDown, Loader, BookOpen, CreditCard, LayoutDashboard, ShoppingBag, FolderKanban, UserCircle, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { SignInButton, UserAvatar, useAuth, useUser, ClerkLoading, ClerkLoaded, SignOutButton } from '@clerk/nextjs'
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { SearchInput } from "./SearchInput";

export default function Header() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (isSignedIn && user) {
      fetch("/api/sync-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }).catch((error) => {
        console.error("Error syncing user:", error);
      });
    }
  }, [isSignedIn, user]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 w-full border-b z-50 transition-all duration-200 ${
        isScrolled ? "border-gray-100 bg-white/90 backdrop-blur-md shadow-sm" : "border-gray-100 bg-white/80 backdrop-blur-md"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link href="/" className="flex items-center transition-opacity duration-200 gap-2">
              <Image
                src="/logos/atribot-black.svg"
                alt="AtriBOT"
                width={120}
                height={32}
                className="h-8 w-auto"
                priority
              />
              <span className="text-2xl font-bold font-orbitron">Atri<span className="text-[#2b7fff]">BOT</span></span>
            </Link>

            <nav className="hidden md:flex items-center space-x-1">
              <Link href="/" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Home</Link>
              
              {/* Wiki Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer">
                    Wiki
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/components" className="w-full cursor-pointer">Docs</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/tutorials" className="w-full cursor-pointer">Tutorials</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/projects" className="w-full cursor-pointer">Projects</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Link href="/simulations" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Simulations</Link>
              
              <div className="hidden lg:flex items-center space-x-1">
                <Link href="/courses" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Courses</Link>
                <Link href="/store" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Store</Link>
                <Link href="/become-a-maker" className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200">Become a Maker</Link>
                <Link href="/about-us" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">About</Link>
                <Link href="/contact-us" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Contact</Link>
              </div>

              <div className="lg:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                      More <MoreHorizontal className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link href="/simulations" className="w-full">Simulations</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/courses" className="w-full">Courses</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/store" className="w-full">Store</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/become-a-maker" className="w-full font-bold text-blue-600">Become a Maker</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/about-us" className="w-full">About</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/contact-us" className="w-full">Contact</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <SearchInput className="lg:w-64 md:w-48" />

              <ClerkLoading> 
                <Loader className="h-6 w-6 text-gray-500 animate-spin duration-500" />
              </ClerkLoading>

              <ClerkLoaded>
               {!isSignedIn && (
                <SignInButton mode="modal">
                  <Button variant="blue">Sign In</Button>
                </SignInButton>
              )}
              {isSignedIn && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 cursor-pointer rounded-full hover:bg-gray-50 p-1 transition-colors">
                      <UserAvatar />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/student" className="w-full cursor-pointer flex items-center gap-2">
                        <LayoutDashboard className="h-4 w-4 text-gray-500" />
                        <span>My Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/payments" className="w-full cursor-pointer flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4 text-gray-500" />
                        <span>My Purchases</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/my-purchased-projects" className="w-full cursor-pointer flex items-center gap-2">
                        <FolderKanban className="h-4 w-4 text-gray-500" />
                        <span>My Projects Library</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="w-full cursor-pointer flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-gray-500" />
                        <span>Editor Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <div className="h-px bg-gray-100 my-1" />
                    <SignOutButton>
                      <DropdownMenuItem className="cursor-pointer flex items-center gap-2 text-red-600 focus:text-red-600 focus:bg-red-50">
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </DropdownMenuItem>
                    </SignOutButton>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
                </ClerkLoaded>
              
            </div>

            <div className="flex md:hidden items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className="h-10 w-10 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              >
                <Search className="h-6 w-6" />
              </Button>
               <ClerkLoading> 
                <Loader className="h-6 w-6 text-gray-500 animate-spin duration-500" />
              </ClerkLoading>

              <ClerkLoaded>
               {!isSignedIn && (
                <SignInButton mode="modal">
                  <Button variant="blue">Sign In</Button>
                </SignInButton>
              )}
              {isSignedIn && (
                <div className="flex items-center gap-2 cursor-pointer">
                  <Link href="/student">
                  <UserAvatar />
                  </Link>
                </div>
              )}
                </ClerkLoaded>
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="h-10 w-10 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    <Menu className="h-7 w-7" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-0 border-l-0">
                  <div className="flex flex-col h-full bg-white">
                    <SheetDescription className="sr-only">
                      Mobile navigation menu for AtriBOT
                    </SheetDescription>

                    <div className="flex items-center justify-between p-4 border-b border-gray-100">
                      <SheetTitle className="text-sm font-black text-gray-900 uppercase tracking-widest">
                        Menu
                      </SheetTitle>
                    </div>

                    <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
                      <div className="space-y-1">
                        {[
                          { label: "Home", href: "/" },
                          { label: "Simulations", href: "/simulations" },
                          { label: "Courses", href: "/courses" },
                          { label: "Store", href: "/store" },
                          { label: "Become a Maker", href: "/become-a-maker", highlight: true },
                          { label: "About", href: "/about-us" },
                          { label: "Contact", href: "/contact-us" },
                        ].map((link) => (
                          <Link
                            key={link.label}
                            href={link.href}
                            className={`block px-4 py-3 text-lg font-bold hover:bg-gray-50 rounded-xl transition-all ${
                              (link as any).highlight
                                ? "text-blue-600 bg-blue-50 hover:bg-blue-100"
                                : "text-gray-900 hover:text-blue-600"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <div className="px-4 py-2 text-xs font-black uppercase tracking-widest text-gray-400">
                          Wiki
                        </div>
                        {[
                          { label: "Docs", href: "/components" },
                          { label: "Tutorials", href: "/tutorials" },
                          { label: "Projects", href: "/projects" },
                        ].map((link) => (
                          <Link
                            key={link.label}
                            href={link.href}
                            className="block px-8 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-xl transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 border-t border-gray-100">
                      {!isSignedIn ? (
                        <SignInButton mode="modal">
                          <Button variant="blue" className="w-full h-12 text-base font-bold">
                            Sign In
                          </Button>
                        </SignInButton>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl mb-2">
                            <span className="text-sm font-medium text-gray-600 px-2">Account</span>
                             <UserAvatar />
                          </div>
                          <Link
                            href="/student"
                            className="flex items-center gap-2 px-4 py-3 text-base font-bold text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <LayoutDashboard className="h-5 w-5 text-gray-500" />
                            My Dashboard
                          </Link>
                          <Link
                            href="/payments"
                            className="flex items-center gap-2 px-4 py-3 text-base font-bold text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <ShoppingBag className="h-5 w-5 text-gray-500" />
                            My Purchases
                          </Link>
                          <Link
                            href="/my-purchased-projects"
                            className="flex items-center gap-2 px-4 py-3 text-base font-bold text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <FolderKanban className="h-5 w-5 text-gray-500" />
                            My Projects Library
                          </Link>
                          <Link
                            href="/dashboard"
                            className="flex items-center gap-2 px-4 py-3 text-base font-bold text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <BookOpen className="h-5 w-5 text-gray-500" />
                            Editor Dashboard
                          </Link>
                          <SignOutButton>
                            <button className="w-full flex items-center gap-2 px-4 py-3 text-base font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all">
                              <LogOut className="h-5 w-5" />
                              Sign Out
                            </button>
                          </SignOutButton>
                        </div>
                      )}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="md:hidden pb-4">
              <SearchInput onSearch={() => setMobileSearchOpen(false)} />
            </div>
          )}
        </div>
      </header>
    </>
  );
}
