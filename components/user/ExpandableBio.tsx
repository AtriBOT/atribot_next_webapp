'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ExpandableBioProps {
  bio: string;
}

export function ExpandableBio({ bio }: ExpandableBioProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Strip HTML tags to count words safely for the preview
  const strippedBio = bio.replace(/<[^>]*>?/gm, '');
  const words = strippedBio.trim().split(/\s+/);
  const isLong = words.length > 20;

  if (!isLong) {
    return (
      <div 
        className="text-base md:text-[17px] lg:text-lg text-gray-500 leading-relaxed font-medium" 
        dangerouslySetInnerHTML={{ __html: bio }} 
      />
    );
  }

  const truncatedBio = words.slice(0, 20).join(' ') + '...';

  return (
    <div className="space-y-4">
      <div 
        className="text-base md:text-[17px] lg:text-lg text-gray-500 leading-relaxed font-medium transition-all duration-300" 
        dangerouslySetInnerHTML={{ __html: isExpanded ? bio : truncatedBio }} 
      />
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-black text-xs uppercase tracking-widest transition-colors group"
      >
        {isExpanded ? (
          <>
            Show Less 
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </>
        ) : (
          <>
            Read More 
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </>
        )}
      </button>
    </div>
  );
}
