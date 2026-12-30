import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface SatelliteMapProps {
  heightClass?: string;
  compact?: boolean;
}

export const SatelliteMap: React.FC<SatelliteMapProps> = ({
  heightClass = 'h-72 sm:h-80 lg:h-[360px]',
  compact = false,
}) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[#e5e2dc] bg-white dark:border-[#1f2e47] dark:bg-[#121c2e]">
      <div className={`relative w-full bg-[#e8e5df] dark:bg-[#0f192b] ${heightClass}`}>
        <iframe
          title="Shri Shikharji Travels Satellite Location Map — Madhuban Main Rd"
          src={BUSINESS.mapEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e2dc] bg-[#faf9f7] px-4 dark:border-[#1f2e47] dark:bg-[#0f1829] ${
          compact ? 'py-2.5' : 'py-3.5'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2 text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
          <span className="truncate font-medium text-[#0f1e33] dark:text-[#f3f5f8]">
            {BUSINESS.shortAddress}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden tabular-nums sm:inline">
            {BUSINESS.coordinates.display}
          </span>
        </div>
        <a
          href={BUSINESS.mapOpenUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#d96b16] transition-colors hover:text-[#bf590b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:text-[#f08a30] dark:hover:text-[#ff9c45]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};
