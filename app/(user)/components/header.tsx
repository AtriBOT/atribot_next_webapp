"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Orbitron } from "next/font/google";
import { SignInButton, UserButton, useAuth, useUser } from '@clerk/nextjs'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const orbitron = Orbitron({ subsets: ["latin"] });

export default function Header() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState("");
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
      <header className={`bg-white sticky top-0 z-50 backdrop-blur-sm bg-opacity-95 transition-shadow duration-300 ${isScrolled ? "shadow-md" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center transition-opacity duration-200 gap-2">
              <Image
                src="/logos/atribot-black.svg"
                alt="AtriBOT"
                width={120}
                height={32}
                className="h-8 w-auto"
                priority
              />
              <span className={`text-2xl font-bold ${orbitron.className}`}>Atri<span className="text-blue-600">BOT</span></span>
            </Link>

            <nav className="hidden md:flex items-center space-x-1">
              <Link href="/" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Home</Link>
              <Link href="/articles" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Articles</Link>
              <Link href="/learn" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Learn</Link>
              <Link href="/kits" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Kits</Link>
              <Link href="/about-us" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">About</Link>
              <Link href="/contact-us" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">Contact</Link>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 rounded-full"
                />
              </div>
              {!isSignedIn && (
                <SignInButton mode="modal">
                  <Button>Sign In</Button>
                </SignInButton>
              )}
              {isSignedIn && <UserButton />}
            </div>

            <div className="flex md:hidden items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => setMobileSearchOpen(!mobileSearchOpen)}>
                <Search className="h-5 w-5" />
              </Button>
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <SheetHeader>
                    <SheetTitle>
                       <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                      <Image src="/logos/atribot-black.svg" alt="AtriBOT" width={100} height={28} className="h-7 w-auto" priority />
                      <span className={`text-xl font-bold ${orbitron.className}`}>Atri<span className="text-blue-600">BOT</span></span>
                    </Link>
                      </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col h-full mt-4">
                   
                    <nav className="flex flex-col space-y-1 flex-1">
                      <Link href="/" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                      <Link href="/articles" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>Articles</Link>
                      <Link href="/learn" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>Learn</Link>
                      <Link href="/kits" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>Kits</Link>
                      <Link href="/about-us" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>About</Link>
                      <Link href="/contact-us" className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    </nav>
                    <div className="pt-4 border-t px-4 py-2">
                      {!isSignedIn && (
                        <SignInButton mode="modal">
                          <Button className="w-full">Sign In</Button>
                        </SignInButton>
                      )}
                      {isSignedIn && <div className="flex justify-center"><UserButton /></div>}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="md:hidden pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 rounded-full"
                />
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
