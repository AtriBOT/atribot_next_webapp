"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Loader2, BookOpen, Rocket, Cpu, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { getSuggestions } from "../search/_actions";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Suggestion {
  title: string;
  slug: string;
  categorySlug: string;
  type: 'tutorial' | 'project' | 'component';
}

export function SearchInput({ className, onSearch }: { className?: string, onSearch?: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 2) {
        setSuggestions([]);
        return;
      }
      setIsLoading(true);
      const result = await getSuggestions(query);
      if (result.success && result.data) {
        setSuggestions(result.data as Suggestion[]);
      }
      setIsLoading(false);
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
      if (onSearch) onSearch();
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'tutorial': return <BookOpen className="w-4 h-4 text-teal-500" />;
      case 'project': return <Rocket className="w-4 h-4 text-orange-500" />;
      case 'component': return <Cpu className="w-4 h-4 text-blue-500" />;
      default: return <Search className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
          ) : (
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          )}
        </div>
        <Input
          type="text"
          placeholder="Search tutorials, projects..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-11 pr-4 h-11 bg-gray-50 border-gray-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all duration-300 placeholder:text-gray-400 font-medium"
        />
      </form>

      <AnimatePresence>
        {isOpen && (query.length >= 2 || suggestions.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden z-[60]"
          >
            <div className="p-2">
              {suggestions.length > 0 ? (
                <div className="space-y-1">
                  <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Quick Suggestions
                  </div>
                  {suggestions.map((item, idx) => (
                    <Link
                      key={idx}
                      href={`/${item.type}s/${item.categorySlug || 'general'}/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-50 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-white shadow-sm transition-colors">
                        {getIcon(item.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </p>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                          {item.type}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  ))}
                  <button
                    onClick={handleSearch}
                    className="w-full flex items-center justify-between px-4 py-3 bg-blue-50/50 hover:bg-blue-50 rounded-2xl transition-colors text-left group mt-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                        <Search className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-blue-600">
                        See all results for "{query}"
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              ) : query.length >= 2 && !isLoading ? (
                <div className="p-8 text-center">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Search className="w-6 h-6 text-gray-300" />
                  </div>
                  <p className="text-sm font-bold text-gray-900">No matches found</p>
                  <p className="text-xs text-gray-500 mt-1">Try a different keyword</p>
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
