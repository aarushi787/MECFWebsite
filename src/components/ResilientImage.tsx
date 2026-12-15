import { useState } from 'react';
import { Zap } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'MECF Pune Testing Facility',
  loading,
  fetchPriority,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-white to-[#F2F0EB] border border-[#DCE3EC] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3A63]/35 bg-[#1E3A63]/10 text-[#1E3A63]">
          <Zap className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-medium text-[#0F1E36]">{fallbackTitle}</p>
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
      loading={loading}
      fetchPriority={fetchPriority}
    />
  );
}
