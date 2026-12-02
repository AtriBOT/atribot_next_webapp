import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Gamepad2,
  Layers,
  Zap,
  FlaskConical,
  Search,
  CircuitBoard,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import JsonLd from "@/components/seo/JsonLd";
import { getCategories, getPublishedSimulations } from "../(admin)/admin/simulations/_actions";
import { getPlainText } from "@/lib/rich-text";

const siteUrl = "https://atribot.in";

export const metadata: Metadata = {
  title: "Interactive STEM & Engineering Simulations | AtriBOT",
  description:
    "Explore hands-on interactive simulations for electronics, sensors, and robotics. Learn by experimenting in your browser with AtriBOT's virtual STEM lab.",
  keywords: [
    "interactive simulations",
    "STEM simulations",
    "electronics simulator",
    "circuit simulation",
    "sensor simulation",
    "robotics simulation",
    "online virtual lab",
    "AtriBOT",
  ],
  openGraph: {
    type: "website",
    title: "Interactive STEM & Engineering Simulations | AtriBOT",
    description:
      "Explore hands-on interactive simulations for electronics, sensors, and robotics in your browser.",
    url: siteUrl,
    siteName: "AtriBOT",
    images: [
      {
        url: `${siteUrl}/logos/atribot-black.svg`,
        width: 1200,
        height: 630,
        alt: "AtriBOT Interactive Simulations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interactive STEM & Engineering Simulations | AtriBOT",
    description:
      "Explore hands-on interactive simulations for electronics, sensors, and robotics in your browser.",
    images: [`${siteUrl}/logos/atribot-black.svg`],
  },
};

export default async function Home() {
  const [categoriesResult, simulationsResult] = await Promise.all([
    getCategories("simulation"),
    getPublishedSimulations(),
  ]);

  const categories =
    categoriesResult.success && categoriesResult.data ? categoriesResult.data : [];
  const simulations =
    simulationsResult.success && simulationsResult.data ? simulationsResult.data : [];
  const featured = simulations.slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AtriBOT",
    url: siteUrl,
    description:
      "Interactive STEM and engineering simulations for electronics, sensors, and robotics.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const features = [
    {
      title: "Learn by Doing",
      description:
        "Experiment with circuits, sensors, and switches in real time instead of just reading about them.",
      icon: CircuitBoard,
    },
    {
      title: "Instant Feedback",
      description:
        "Change an input and watch the output react immediately so concepts click faster.",
      icon: Zap,
    },
    {
      title: "No Hardware Needed",
      description:
        "Try every experiment right in your browser before you build the real thing.",
      icon: FlaskConical,
    },
    {
      title: "Guided Learning",
      description:
        "Each simulation is paired with topics and learning goals to keep you on track.",
      icon: Lightbulb,
    },
  ];

  return (
    <div className="min-h-screen">
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-70" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-8">
              <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                <Gamepad2 className="w-4 h-4" />
                Virtual STEM Lab
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
                  Explore Interactive{" "}
                  <span className="text-purple-600">Simulations</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Discover electronics, sensors, and robotics through hands-on
                  simulations. Learn by experimenting in your browser — no
                  hardware required.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/simulations">
                  <Button variant="purple" size="lg" className="w-full sm:w-auto">
                    <Gamepad2 className="mr-2 h-5 w-5" />
                    Browse Simulations
                  </Button>
                </Link>
                <Link href="#categories">
                  <Button
                    variant="purpleOutline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Layers className="mr-2 h-5 w-5" />
                    Explore Categories
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-2">
                <div>
                  <p className="text-3xl font-extrabold text-gray-900">
                    {simulations.length}+
                  </p>
                  <p className="text-sm text-gray-500 font-medium">
                    Simulations
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gray-900">
                    {categories.length}
                  </p>
                  <p className="text-sm text-gray-500 font-medium">
                    Categories
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gray-900">100%</p>
                  <p className="text-sm text-gray-500 font-medium">
                    Browser-based
                  </p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 p-1 shadow-2xl">
                <div className="w-full h-full rounded-[1.35rem] bg-white flex items-center justify-center overflow-hidden">
                  {featured[0]?.thumbnail ? (
                    <Image
                      src={featured[0].thumbnail}
                      alt={featured[0].name}
                      width={600}
                      height={600}
                      className="w-full h-full object-cover"
                      priority
                    />
                  ) : (
                    <Gamepad2 className="w-32 h-32 text-purple-200" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section id="categories" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Browse by Category
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Jump straight into the area you want to explore.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/simulations?category=${category.slug}`}
                  className="group bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-purple-100 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center shrink-0 group-hover:bg-purple-600 transition-colors">
                      <CircuitBoard className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {category.description ||
                          `Explore ${category.name} simulations.`}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Simulations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Featured Simulations
              </h2>
              <p className="text-lg text-gray-600">
                Pick a simulation and start experimenting right away.
              </p>
            </div>
            <Link href="/simulations">
              <Button variant="purpleOutline">
                View all
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {featured.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <Gamepad2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Simulations coming soon
              </h3>
              <p className="text-gray-500">
                New interactive simulations are on the way. Check back later!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((simulation: any) => (
                <Link
                  key={simulation.id}
                  href={`/simulations/${simulation.categorySlug || "uncategorized"}/${simulation.slug}`}
                  className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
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
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                      {simulation.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-grow">
                      {getPlainText(simulation.description) ||
                        "Explore this interactive simulation to learn and experiment."}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Simulate */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Learn with Simulations?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Interactive experiments make abstract electronics and robotics
              concepts concrete and memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 px-8 py-14 lg:px-16 lg:py-20 text-center">
            <div className="relative max-w-2xl mx-auto">
              <Search className="w-10 h-10 text-white/80 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to start experimenting?
              </h2>
              <p className="text-lg text-purple-100 mb-8">
                Dive into the simulation library and bring your ideas to life in
                the browser.
              </p>
              <Link href="/simulations">
                <Button
                  size="lg"
                  className="bg-white text-purple-700 hover:bg-purple-50"
                >
                  <Gamepad2 className="mr-2 h-5 w-5" />
                  Open the Simulation Library
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
