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
        className={`relative flex flex-col items-center justify-center bg-[var(--canvas-inset)] border border-[var(--border-hairline)] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--ink-primary)]/35 bg-[var(--ink-primary)]/10 text-[var(--ink-primary)]">
          <Zap className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-medium text-[var(--ink-primary)]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-[var(--ink-muted)]">{alt}</p>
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
