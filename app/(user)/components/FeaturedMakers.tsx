import { getPublicAuthors } from "../authors/_actions";
import Link from "next/link";
import { ArrowRight, User, Wrench } from "lucide-react";

interface MakerProfile {
  id: number;
  userId: number;
  displayName: string;
  slug: string;
  avatar: string | null;
  bio: string | null;
  shortBio: string | null;
  website: string | null;
  twitter: string | null;
  linkedin: string | null;
  github: string | null;
  youtube: string | null;
  featuredImage: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  tutorialCount: number;
  projectCount: number;
  componentCount: number;
  totalContent: number;
}

export default async function FeaturedMakers() {
  const result = await getPublicAuthors(16);
  const makers = (result.success && result.data) ? (result.data as MakerProfile[]) : [];

  if (makers.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-2">
            <Wrench className="w-6 h-6 md:w-8 md:h-8 text-[#7c3aed]" />
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#7c3aed] uppercase tracking-wider">
              Most Popular Makers
            </h2>
          </div>

          <Link
            href="/authors"
            className="hidden md:inline-flex items-center gap-1.5 bg-[#7c3aed]/5 hover:bg-[#7c3aed]/10 text-[#7c3aed] font-bold uppercase tracking-wider text-sm px-5 py-2.5 rounded-md transition-colors"
          >
            All Most Popular Makers
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 md:gap-6">
          {makers.map((maker) => (
            <Link
              key={maker.id}
              href={`/authors/${maker.slug}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative w-full aspect-square max-w-[140px]">
                <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-[#7c3aed] transition-colors duration-300" />
                <div className="absolute inset-1 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-100 group-hover:border-[#7c3aed]/60 group-hover:scale-105 transition-all duration-300 shadow-sm group-hover:shadow-lg">
                  {maker.avatar ? (
                    <img
                      src={maker.avatar}
                      alt={maker.displayName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#7c3aed]/10 text-[#7c3aed]/60">
                      <User className="h-1/3 w-1/3" />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 w-full">
                <p className="text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wider truncate group-hover:text-[#7c3aed] transition-colors">
                  {maker.displayName.replace(/\s+/g, "_").toUpperCase()}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link
            href="/authors"
            className="flex items-center justify-center gap-2 w-full bg-[#7c3aed]/5 hover:bg-[#7c3aed]/10 text-[#7c3aed] font-bold uppercase tracking-wider text-sm py-3 rounded-md transition-colors"
          >
            All Most Popular Makers
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-10 border-b border-gray-200" />
      </div>
    </section>
  );
}
