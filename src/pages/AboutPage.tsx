import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import {
  ABOUT_STANDARDS,
  BUSINESS,
  IMAGES,
  PageId,
  REVIEWS,
} from '../data/business';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Editorial Intro */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
            About {BUSINESS.name}
          </p>
          <h1
            className="font-display mt-2 font-semibold leading-tight tracking-tight text-[#0f1e33] dark:text-white"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Built on punctuality, safety, and local trust in Madhuban
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
            Based right on Madhuban Main Road, {BUSINESS.name} helps pilgrims, families, and
            travelers navigate the Parasnath region smoothly at any hour of the day or night.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
            A visit to Shri Sammed Shikharji often involves overnight trains, pre-dawn climbs, and
            elderly family members. We keep our service straightforward: clean AC vehicles,
            respectful local drivers, clear fares before departure, and a real person answering
            the phone 24 hours a day.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#d96b16] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#bf590b] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
            >
              <span>Book a Ride</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('fleet')}
              className="inline-flex h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#d6d2c9] bg-white px-5 text-sm font-semibold text-[#0f1e33] transition-colors hover:border-[#d96b16] hover:text-[#d96b16] dark:border-[#243552] dark:bg-[#121c2e] dark:text-[#f3f5f8] dark:hover:border-[#f08a30] dark:hover:text-[#f08a30]"
            >
              Explore Our Fleet
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-[#e5e2dc] bg-[#eae5dc] dark:border-[#1f2e47] dark:bg-[#121c2e]">
            <SafeImage
              src={IMAGES.heroHills}
              alt="Early morning golden light over the forested Parasnath Hills near Madhuban"
              className="h-full w-full object-cover"
              fallbackLabel="Madhuban, Jharkhand"
            />
          </div>
        </div>
      </div>

      {/* Proof Strip */}
      <section className="mt-14 grid grid-cols-1 gap-6 border-y border-[#e5e2dc] py-10 dark:border-[#1f2e47] sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-1.5 text-[#d96b16] dark:text-[#f08a30]">
            <Star className="h-5 w-5 fill-current" />
            <span className="font-sans text-3xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
              {BUSINESS.rating} / 5
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#4e5b6d] dark:text-[#a4b0c2]">
            Google rating earned across {BUSINESS.reviewCount} verified customer reviews
          </p>
        </div>

        <div>
          <div className="font-sans text-3xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
            24 / 7
          </div>
          <p className="mt-1.5 text-sm text-[#4e5b6d] dark:text-[#a4b0c2]">
            Continuous dispatch Monday to Sunday for late-night and early-morning arrivals
          </p>
        </div>

        <div>
          <div className="font-sans text-3xl font-bold tabular-nums tracking-tight text-[#0f1e33] dark:text-white">
            825329
          </div>
          <p className="mt-1.5 text-sm text-[#4e5b6d] dark:text-[#a4b0c2]">
            Locally rooted on Madhuban Main Rd with direct knowledge of nearby dharamshalas
          </p>
        </div>
      </section>

      {/* Operating Standards */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-3xl">
          How we serve every traveler
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABOUT_STANDARDS.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-[#e5e2dc] bg-white p-6 dark:border-[#1f2e47] dark:bg-[#121c2e]"
            >
              <span className="font-sans text-xs font-semibold tabular-nums text-[#d96b16] dark:text-[#f08a30]">
                {item.number}.
              </span>
              <h3 className="font-display mt-2 text-xl font-semibold text-[#0f1e33] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* All Customer Reviews */}
      <section className="mt-16 border-t border-[#e5e2dc] pt-12 dark:border-[#1f2e47]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
            Social proof · {BUSINESS.reviewCount} Google reviews
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#0f1e33] dark:text-white sm:text-3xl">
            Words from travelers who rode with us
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((review) => (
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
                <blockquote className="mt-3 text-sm leading-relaxed text-[#243247] dark:text-[#d5dce6]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-5 border-t border-[#e5e2dc] pt-4 dark:border-[#1f2e47]">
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
