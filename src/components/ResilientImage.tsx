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
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-white to-[#F2F0EB] border border-[#E7E2D9] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-[#2F9C78]/35 bg-[#2F9C78]/10 text-[#2F9C78]">
          <Zap className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-medium text-[#263241]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-[#667085]">{alt}</p>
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
