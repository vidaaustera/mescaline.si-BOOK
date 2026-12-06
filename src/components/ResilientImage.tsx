import {useState} from 'react';
import {BookOpen} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#101512] border border-[#1d2721] p-8 text-center aspect-[3/4] ${className}`}
      >
        <BookOpen className="w-8 h-8 text-emerald-400/80 mb-4" aria-hidden="true" />
        <p className="font-serif text-lg text-[#f1f5f2] leading-snug">{fallbackTitle}</p>
        {fallbackSubtitle ? (
          <p className="text-xs text-neutral-400 mt-2 font-mono">{fallbackSubtitle}</p>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
