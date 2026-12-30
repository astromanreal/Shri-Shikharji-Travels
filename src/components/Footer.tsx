import React from 'react';
import { Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { BUSINESS, PageId, buildWhatsAppUrl } from '../data/business';
import { SatelliteMap } from './SatelliteMap';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  showMap?: boolean;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'fleet', label: 'Our Fleet' },
  { id: 'services', label: 'Services & Routes' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, showMap = true }) => {
  return (
    <footer className="border-t border-[#e5e2dc] bg-[#f4f2ee] text-[#0f1e33] transition-colors duration-200 dark:border-[#1f2e47] dark:bg-[#080e19] dark:text-[#f3f5f8]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {showMap && (
          <div className="mb-12 grid grid-cols-1 items-center gap-8 border-b border-[#e5e2dc] pb-12 dark:border-[#1f2e47] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#d96b16] dark:text-[#f08a30]">
                Visit our office
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-3xl">
                Find us on Madhuban Main Road
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                {BUSINESS.address}. Situated conveniently along the main approach road to Shri
                Sammed Shikharji, with 24/7 dispatch support for railway station pickups and
                outstation departures.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0f1e33] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e324d] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#d6d2c9] bg-white px-4 text-sm font-semibold text-[#0f1e33] transition-colors hover:border-[#d96b16] hover:text-[#d96b16] dark:border-[#243552] dark:bg-[#121c2e] dark:text-[#f3f5f8] dark:hover:border-[#f08a30] dark:hover:text-[#f08a30]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <SatelliteMap heightClass="h-64 sm:h-72" compact />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display cursor-pointer text-xl font-semibold tracking-tight text-[#0f1e33] dark:text-white"
            >
              {BUSINESS.name}
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
              Dedicated taxi, Parasnath Railway Station transfer, and pilgrimage tour specialists
              serving Madhuban and surrounding routes around the clock.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
              <Star className="h-3.5 w-3.5 fill-[#d96b16] text-[#d96b16] dark:fill-[#f08a30] dark:text-[#f08a30]" />
              <span className="font-semibold tabular-nums text-[#0f1e33] dark:text-white">
                {BUSINESS.rating} / 5
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BUSINESS.reviewCount} Google Reviews</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-[#0f1e33] dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="cursor-pointer text-[#4e5b6d] transition-colors hover:text-[#d96b16] dark:text-[#a4b0c2] dark:hover:text-[#f08a30]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-[#0f1e33] dark:text-white">
              Contact Details
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-[#4e5b6d] dark:text-[#a4b0c2]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                <a
                  href={BUSINESS.phoneHref}
                  className="tabular-nums transition-colors hover:text-[#0f1e33] dark:hover:text-white"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e2dc] pt-6 text-xs text-[#647082] dark:border-[#1f2e47] dark:text-[#8694a9]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="tabular-nums">
            Madhuban, Jharkhand 825329 · {BUSINESS.coordinates.display}
          </p>
        </div>
      </div>
    </footer>
  );
};
