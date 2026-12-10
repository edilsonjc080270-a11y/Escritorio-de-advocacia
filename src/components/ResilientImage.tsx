import { useState } from 'react';
import { Scale } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  darkFallback = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          darkFallback
            ? 'bg-gradient-to-br from-[#0B1320] via-[#131F33] to-[#1C2A42] text-slate-300'
            : 'bg-gradient-to-br from-[#F1F3F6] via-[#E8ECF2] to-[#DCE2EB] text-[#0B1320]'
        } ${className}`}
      >
        <Scale className="h-7 w-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel && (
          <span className="max-w-xs text-xs font-medium tracking-wide opacity-75">
            {fallbackLabel}
          </span>
        )}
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
