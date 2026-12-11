import { useState } from 'react';
import { Zap } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'MECF Pune Testing Facility',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-white to-[#F2F0EB] border border-[#E2E8F0] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-[#B45309]/35 bg-[#B45309]/10 text-[#B45309]">
          <Zap className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-medium text-[#0F172A]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-[#475569]">{alt}</p>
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
