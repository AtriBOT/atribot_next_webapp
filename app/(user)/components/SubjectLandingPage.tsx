import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

type SubjectLandingPageProps = {
  pathname: string;
  title: string;
  highlightedTitle: string;
  description: string;
  categories: { name: string; slug: string }[];
  activeCategory?: string;
};

export default function SubjectLandingPage({
  pathname,
  title,
  highlightedTitle,
  description,
  categories,
  activeCategory,
}: SubjectLandingPageProps) {
  const selectedCategory = categories.find(
    (category) => category.slug === activeCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <BookOpen className="w-4 h-4" />
          Learning Hub
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          {title} <span className="text-purple-600">{highlightedTitle}</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>

      <nav
        aria-label={`${title} categories`}
        className="flex items-center gap-4 overflow-x-auto pb-12 no-scrollbar justify-start md:justify-center"
      >
        <Link href={pathname} scroll={false} aria-current={!selectedCategory ? "page" : undefined}>
          <Button
            variant={!selectedCategory ? "purple" : "purpleOutline"}
            className="rounded-2xl px-8"
          >
            All
          </Button>
        </Link>
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`${pathname}?category=${category.slug}`}
            scroll={false}
            aria-current={selectedCategory?.slug === category.slug ? "page" : undefined}
          >
            <Button
              variant={selectedCategory?.slug === category.slug ? "purple" : "purpleOutline"}
              className="rounded-2xl px-6"
            >
              {category.name}
            </Button>
          </Link>
        ))}
      </nav>

      <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {selectedCategory
            ? `No ${selectedCategory.name} content yet`
            : "Content coming soon"}
        </h2>
        <p className="text-gray-500">
          {selectedCategory
            ? `The AtriBOT team is working on ${selectedCategory.name} content. Please check back soon.`
            : "The AtriBOT team is working on this section. Please check back soon."}
        </p>
      </div>
    </div>
  );
}
