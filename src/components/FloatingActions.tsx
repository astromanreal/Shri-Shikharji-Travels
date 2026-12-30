import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export const FloatingActions: React.FC = () => {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-40 flex flex-row items-center gap-2.5 sm:bottom-6 sm:right-6 sm:flex-col sm:items-end sm:gap-3"
    >
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Shri Shikharji Travels"
        className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#15803d] px-3.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d] sm:h-12 sm:px-4"
      >
        <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
        <span className="whitespace-nowrap text-xs sm:text-sm">WhatsApp</span>
      </a>

      <a
        href={BUSINESS.phoneHref}
        aria-label={`Call Shri Shikharji Travels at ${BUSINESS.phoneDisplay}`}
        className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#0f1e33] px-3.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#d96b16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45] sm:h-12 sm:px-4"
      >
        <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
        <span className="whitespace-nowrap text-xs sm:text-sm">Call Now</span>
      </a>
    </div>
  );
};
