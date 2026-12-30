import React from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  POPULAR_ROUTES,
  SERVICES,
} from '../data/business';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onInquireRoute: (destination: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onInquireRoute }) => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Header split */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
            Services &amp; Routes
          </p>
          <h1
            className="font-display mt-2 font-semibold leading-tight tracking-tight text-[#0f1e33] dark:text-white"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Transfers designed around your pilgrimage schedule
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
            From late-night Parasnath Railway Station arrivals to multi-day Jain pilgrimage
            circuits and airport transfers, every ride is backed by 24/7 dispatch from Madhuban
            Main Road.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#d96b16] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#bf590b] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-[#e5e2dc] bg-[#eae5dc] dark:border-[#1f2e47] dark:bg-[#121c2e]">
            <SafeImage
              src={IMAGES.templeRoad}
              alt="Scenic hill route approaching Shri Sammed Shikharji at dawn"
              className="h-full w-full object-cover"
              fallbackLabel="Shikharji Pilgrimage Route"
            />
          </div>
        </div>
      </div>

      {/* Numbered Services Breakdown */}
      <section className="mt-16 border-t border-[#e5e2dc] pt-12 dark:border-[#1f2e47] lg:mt-20 lg:pt-16">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-3xl">
          Core travel services
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="flex flex-col rounded-xl border border-[#e5e2dc] bg-white p-6 dark:border-[#1f2e47] dark:bg-[#121c2e] sm:p-7"
            >
              <span className="font-sans text-xs font-semibold tabular-nums text-[#d96b16] dark:text-[#f08a30]">
                {service.number}.
              </span>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#0f1e33] dark:text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                {service.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#e5e2dc] pt-4 dark:border-[#1f2e47]">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#243247] dark:text-[#d5dce6]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Route Table */}
      <section className="mt-16 border-t border-[#e5e2dc] pt-12 dark:border-[#1f2e47] lg:mt-20 lg:pt-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
            Common routes from Madhuban
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-3xl">
            Stations, airports &amp; pilgrimage circuits
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
            Approximate one-way road distances and travel times starting from Madhuban Main Rd.
            Custom pickup points and multi-stop itineraries are always welcome.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl border border-[#e5e2dc] bg-white dark:border-[#1f2e47] dark:bg-[#121c2e]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#e5e2dc] bg-[#faf9f7] text-xs font-semibold text-[#4e5b6d] dark:border-[#1f2e47] dark:bg-[#0f1829] dark:text-[#a4b0c2]">
                <th className="px-5 py-3.5">Route / Destination</th>
                <th className="px-4 py-3.5">Distance</th>
                <th className="px-4 py-3.5">Est. Time</th>
                <th className="px-4 py-3.5">Recommended Vehicle</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2dc] dark:divide-[#1f2e47]">
              {POPULAR_ROUTES.map((route) => (
                <tr
                  key={route.destination}
                  className="transition-colors hover:bg-[#faf9f7] dark:hover:bg-[#162238]"
                >
                  <td className="px-5 py-4">
                    <div className="font-semibold text-[#0f1e33] dark:text-white">
                      {route.destination}
                    </div>
                    <div className="mt-0.5 text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
                      {route.tripType}
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium tabular-nums text-[#243247] dark:text-[#d5dce6]">
                    {route.distance}
                  </td>
                  <td className="px-4 py-4 tabular-nums text-[#4e5b6d] dark:text-[#a4b0c2]">
                    {route.duration}
                  </td>
                  <td className="px-4 py-4 text-[#4e5b6d] dark:text-[#a4b0c2]">
                    {route.recommended}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onInquireRoute(route.destination)}
                      className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#d96b16] transition-colors hover:text-[#bf590b] dark:text-[#f08a30] dark:hover:text-[#ff9c45]"
                    >
                      <span>Inquire Route</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
