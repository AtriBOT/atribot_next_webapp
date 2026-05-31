import Image from "next/image";
import Link from "next/link";
import { User, Globe, ArrowRight } from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

interface AuthorCardProps {
  author: {
    displayName: string;
    slug: string;
    avatar?: string | null;
    shortBio?: string | null;
    twitter?: string | null;
    linkedin?: string | null;
    github?: string | null;
    youtube?: string | null;
    website?: string | null;
  };
}

export default function AuthorCard({ author }: AuthorCardProps) {
  if (!author) return null;

  return (
    <div className="mt-16 p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-sm">
        {author.avatar ? (
          <Image
            src={author.avatar}
            alt={author.displayName}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
            <User className="h-10 w-10" />
          </div>
        )}
      </div>

      <div className="flex-1 space-y-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{author.displayName}</h3>
          <p className="text-gray-500 leading-relaxed max-w-2xl">
            {author.shortBio || "Passionate about electronics, robotics, and creating helpful technical content for the community."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
          <Link 
            href={`/authors/${author.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200 group"
          >
            View Profile
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <div className="flex items-center gap-3 text-gray-400">
            {author.website && (
              <Link href={author.website} target="_blank" className="hover:text-blue-600 transition-colors">
                <Globe className="h-5 w-5" />
              </Link>
            )}
            {author.twitter && (
              <Link href={author.twitter} target="_blank" className="hover:text-[#1DA1F2] transition-colors">
                <FaTwitter className="h-5 w-5" />
              </Link>
            )}
            {author.linkedin && (
              <Link href={author.linkedin} target="_blank" className="hover:text-[#0077B5] transition-colors">
                <FaLinkedin className="h-5 w-5" />
              </Link>
            )}
            {author.github && (
              <Link href={author.github} target="_blank" className="hover:text-[#181717] transition-colors">
                <FaGithub className="h-5 w-5" />
              </Link>
            )}
            {author.youtube && (
              <Link href={author.youtube} target="_blank" className="hover:text-[#FF0000] transition-colors">
                <FaYoutube className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
