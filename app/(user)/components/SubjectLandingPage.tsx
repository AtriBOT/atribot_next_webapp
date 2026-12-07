import Link from "next/link";
import Image from "next/image";
import { BookOpen, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPublishedSimulations } from "../../(admin)/admin/simulations/_actions";
import { getPlainText } from "@/lib/rich-text";
import type { ReactNode } from "react";

type SubjectLandingPageProps = {
  pathname: string;
  title: string;
  highlightedTitle: string;
  description: string;
  categories: { name: string; slug: string }[];
  activeCategory?: string;
};

export default async function SubjectLandingPage({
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
  const simulationsResult = await getPublishedSimulations();

  if (!("data" in simulationsResult) || !simulationsResult.data) {
    return (
      <SubjectLayout
        pathname={pathname}
        title={title}
        highlightedTitle={highlightedTitle}
        description={description}
        categories={categories}
        activeCategory={activeCategory}
      >
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <Gamepad2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Simulations are temporarily unavailable
          </h2>
          <p className="text-gray-500">
            We couldn&apos;t load simulations right now. Please try again later.
          </p>
        </div>
      </SubjectLayout>
    );
  }

  const subjectSimulations = simulationsResult.data.filter((simulation) =>
    categories.some((category) => category.slug === simulation.categorySlug)
  );
  const visibleSimulations = selectedCategory
    ? subjectSimulations.filter(
        (simulation) => simulation.categorySlug === selectedCategory.slug
      )
    : subjectSimulations;

  return (
    <SubjectLayout
      pathname={pathname}
      title={title}
      highlightedTitle={highlightedTitle}
      description={description}
      categories={categories}
      activeCategory={activeCategory}
    >
      {visibleSimulations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleSimulations.map((simulation) => (
            <div
              key={simulation.id}
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <Link
                href={`/simulations/${simulation.categorySlug || "uncategorized"}/${simulation.slug}`}
                className="block"
              >
                <div className="aspect-video relative overflow-hidden bg-gray-50">
                  {simulation.thumbnail ? (
                    <Image
                      src={simulation.thumbnail}
                      alt={simulation.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-purple-50 flex items-center justify-center text-purple-200">
                      <Gamepad2 className="w-12 h-12" />
                    </div>
                  )}
                  {simulation.categoryName && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/95 backdrop-blur-md text-purple-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                        {simulation.categoryName}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                    {simulation.name}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
                    {getPlainText(simulation.description) ||
                      "Explore this interactive simulation to learn and experiment."}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      ) : (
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
      )}
    </SubjectLayout>
  );
}

function SubjectLayout({
  pathname,
  title,
  highlightedTitle,
  description,
  categories,
  activeCategory,
  children,
}: SubjectLandingPageProps & { children: ReactNode }) {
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
        <Link
          href={pathname}
          scroll={false}
          aria-current={!activeCategory ? "page" : undefined}
        >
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
            aria-current={
              selectedCategory?.slug === category.slug ? "page" : undefined
            }
          >
            <Button
              variant={
                selectedCategory?.slug === category.slug
                  ? "purple"
                  : "purpleOutline"
              }
              className="rounded-2xl px-6"
            >
              {category.name}
            </Button>
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
