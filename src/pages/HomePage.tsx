import React from 'react';
import { ArrowRight, Clock, Phone, Star, Users } from 'lucide-react';
import { BUSINESS, IMAGES, PageId, REVIEWS, VEHICLES } from '../data/business';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onBookVehicle: (vehicleName: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onBookVehicle }) => {
  const previewFleet = VEHICLES.filter((v) => v.featured).slice(0, 3);
  const featuredReviews = REVIEWS.slice(0, 3);

  return (
    <div>
      {/* Full-width cinematic hero */}
      <section className="relative overflow-hidden bg-[#0b1220]">
        <div className="relative min-h-[540px] w-full sm:min-h-[600px] lg:min-h-[640px]">
          <SafeImage
            src={IMAGES.heroHills}
            alt="Sunrise over the misty forested Parasnath Hills with a winding road approaching Madhuban"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center"
            fallbackLabel="Parasnath Hills, Madhuban"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/90 via-[#0b1220]/50 to-[#0b1220]/25"
          />

          <div className="relative mx-auto flex min-h-[540px] max-w-6xl flex-col justify-end px-4 pb-14 pt-24 sm:min-h-[600px] sm:px-6 sm:pb-16 lg:min-h-[640px] lg:px-8 lg:pb-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#f6b172]">
                Madhuban, Jharkhand · Open 24 Hours
              </p>
              <h1
                className="font-display mt-3 font-semibold leading-[1.08] tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
              >
                Dependable travel for every journey to Shri Shikharji
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e6eaf0] sm:text-lg">
                24/7 Parasnath Railway Station pickups, calm early-morning temple drops, and
                comfortable outstation cabs across Jharkhand, Bihar, and West Bengal.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#d96b16] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#bf590b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f08a30]"
                >
                  <span>Book a Ride</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-column trust strip */}
      <section className="border-b border-[#e5e2dc] bg-white transition-colors duration-200 dark:border-[#1f2e47] dark:bg-[#0f1829]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 md:gap-x-8">
            <div>
              <div className="flex items-center gap-1.5 text-[#d96b16] dark:text-[#f08a30]">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-sans text-2xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
                  {BUSINESS.rating}/5
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#4e5b6d] dark:text-[#a4b0c2]">
                Based on {BUSINESS.reviewCount} Google reviews
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[#d96b16] dark:text-[#f08a30]">
                <Clock className="h-4 w-4" />
                <span className="font-sans text-2xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
                  24/7
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#4e5b6d] dark:text-[#a4b0c2]">
                Open Monday to Sunday, all hours
              </p>
            </div>

            <div>
              <span className="font-sans text-2xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
                18 km
              </span>
              <p className="mt-1 text-xs font-medium text-[#4e5b6d] dark:text-[#a4b0c2]">
                Parasnath Station to Madhuban Main Rd
              </p>
            </div>

            <div>
              <span className="font-sans text-2xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
                4–26
              </span>
              <p className="mt-1 text-xs font-medium text-[#4e5b6d] dark:text-[#a4b0c2]">
                Seating options from sedans to coaches
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services overview split */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
                Serving pilgrims &amp; travelers
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#0f1e33] dark:text-white sm:text-4xl">
                Local knowledge built around train timings and darshan hours
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                Whether your train arrives at Parasnath Junction past midnight or your family plans
                a multi-day circuit covering Pawapuri, Rajgir, and Deoghar, our Madhuban-based
                drivers handle every pickup calmly and on time.
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#e5e2dc] pt-6 dark:border-[#1f2e47]">
              <div className="flex items-baseline gap-4">
                <span className="font-sans text-xs font-semibold tabular-nums text-[#d96b16] dark:text-[#f08a30]">
                  01
                </span>
                <p className="text-sm font-medium text-[#0f1e33] dark:text-[#e2e8f0]">
                  Parasnath Railway Station pickup &amp; drop-off
                </p>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="font-sans text-xs font-semibold tabular-nums text-[#d96b16] dark:text-[#f08a30]">
                  02
                </span>
                <p className="text-sm font-medium text-[#0f1e33] dark:text-[#e2e8f0]">
                  Early-morning Shri Sammed Shikharji foothill drops
                </p>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="font-sans text-xs font-semibold tabular-nums text-[#d96b16] dark:text-[#f08a30]">
                  03
                </span>
                <p className="text-sm font-medium text-[#0f1e33] dark:text-[#e2e8f0]">
                  Ranchi, Gaya &amp; Kolkata outstation transfers
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#d96b16] transition-colors hover:text-[#bf590b] dark:text-[#f08a30] dark:hover:text-[#ff9c45]"
              >
                <span>Explore all services &amp; routes</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-[#e5e2dc] bg-[#eae5dc] dark:border-[#1f2e47] dark:bg-[#121c2e]">
              <SafeImage
                src={IMAGES.templeRoad}
                alt="Sunrise illuminating the peaceful stone-paved pilgrimage path across misty green hills near Madhuban"
                className="h-full w-full object-cover"
                fallbackLabel="Madhuban Pilgrimage Route"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fleet preview */}
      <section className="border-y border-[#e5e2dc] bg-white transition-colors duration-200 dark:border-[#1f2e47] dark:bg-[#0f1829]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
                Well-maintained AC vehicles
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-4xl">
                Our Fleet
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('fleet')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0f1e33] transition-colors hover:text-[#d96b16] dark:text-[#f3f5f8] dark:hover:text-[#f08a30]"
            >
              <span>View all 6 vehicles</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {previewFleet.map((vehicle) => (
              <article
                key={vehicle.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#e5e2dc] bg-[#faf9f7] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#1f2e47] dark:bg-[#121c2e]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#eae5dc] dark:bg-[#0d1524]">
                  <SafeImage
                    src={vehicle.image}
                    alt={`${vehicle.name} available at Shri Shikharji Travels`}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    fallbackLabel={vehicle.name}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
                    <span>{vehicle.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Users className="h-3.5 w-3.5" />
                      {vehicle.seats}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#0f1e33] dark:text-white">
                    {vehicle.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                    {vehicle.bestFor}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#e5e2dc] pt-4 dark:border-[#1f2e47]">
                    <span className="text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
                      {vehicle.luggage}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookVehicle(vehicle.name)}
                      className="cursor-pointer whitespace-nowrap text-sm font-semibold text-[#d96b16] transition-colors hover:text-[#bf590b] dark:text-[#f08a30] dark:hover:text-[#ff9c45]"
                    >
                      Book Now &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Customer Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
              Google Reviews · {BUSINESS.rating}/5 across {BUSINESS.reviewCount} ratings
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-4xl">
              Trusted by visiting families and sanghs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0f1e33] transition-colors hover:text-[#d96b16] dark:text-[#f3f5f8] dark:hover:text-[#f08a30]"
          >
            <span>About our team</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredReviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col justify-between rounded-xl border border-[#e5e2dc] bg-white p-6 dark:border-[#1f2e47] dark:bg-[#121c2e]"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#d96b16] dark:text-[#f08a30]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#243247] dark:text-[#d5dce6]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-[#e5e2dc] pt-4 dark:border-[#1f2e47]">
                <div className="text-sm font-semibold text-[#0f1e33] dark:text-white">
                  {review.name}
                </div>
                <div className="mt-0.5 text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
                  {review.city} · {review.route}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
};
