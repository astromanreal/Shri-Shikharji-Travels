import React, { useState } from 'react';
import { CarFront } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#f2efe9] via-[#eae5dc] to-[#dfd9cd] p-6 text-center dark:from-[#162238] dark:via-[#121c2e] dark:to-[#0d1524]"
      >
        <CarFront className="h-8 w-8 text-[#d96b16] opacity-80 dark:text-[#f08a30]" />
        {fallbackLabel && (
          <span className="max-w-[200px] text-xs font-medium text-[#4e5b6d] dark:text-[#a4b0c2]">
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
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
