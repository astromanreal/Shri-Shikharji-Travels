import React, { useState } from 'react';
import { Briefcase, MessageCircle, Users } from 'lucide-react';
import {
  VEHICLES,
  VehicleCategory,
  buildWhatsAppUrl,
} from '../data/business';
import { SafeImage } from '../components/SafeImage';

interface FleetPageProps {
  onBookVehicle: (vehicleName: string) => void;
}

const FILTER_OPTIONS: { id: VehicleCategory; label: string }[] = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'sedan', label: 'Sedans' },
  { id: 'suv', label: 'SUVs & MPVs' },
  { id: 'tempo', label: 'Tempo Travellers' },
];

export const FleetPage: React.FC<FleetPageProps> = ({ onBookVehicle }) => {
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory>('all');

  const filteredVehicles =
    selectedCategory === 'all'
      ? VEHICLES
      : VEHICLES.filter((vehicle) => vehicle.category === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
          Clean, air-conditioned fleet
        </p>
        <h1
          className="font-display mt-2 font-semibold leading-tight tracking-tight text-[#0f1e33] dark:text-white"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
        >
          Choose the right vehicle for your group
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
          Every vehicle is driven by a licensed local chauffeur familiar with Parasnath Station
          approaches, Madhuban dharamshalas, and highway routes across Jharkhand and Bihar.
        </p>
      </div>

      {/* Interactive segmented filter bar */}
      <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#efece6] p-1 dark:bg-[#121c2e] sm:inline-flex">
        {FILTER_OPTIONS.map((option) => {
          const isActive = selectedCategory === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedCategory(option.id)}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] sm:text-sm ${
                isActive
                  ? 'bg-white text-[#0f1e33] shadow-sm dark:bg-[#1e2d47] dark:text-white'
                  : 'text-[#4e5b6d] hover:text-[#0f1e33] dark:text-[#a4b0c2] dark:hover:text-white'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Vehicle cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredVehicles.map((vehicle) => (
          <article
            key={vehicle.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[#e5e2dc] bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#1f2e47] dark:bg-[#121c2e]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#eae5dc] dark:bg-[#0d1524]">
              <SafeImage
                src={vehicle.image}
                alt={`${vehicle.name} — ${vehicle.seats}`}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                fallbackLabel={`${vehicle.name} · ${vehicle.seats}`}
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="text-xs font-medium text-[#d96b16] dark:text-[#f08a30]">
                {vehicle.categoryLabel}
              </div>
              <h2 className="font-display mt-1 text-xl font-semibold text-[#0f1e33] dark:text-white">
                {vehicle.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4e5b6d] dark:text-[#a4b0c2]">
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Users className="h-3.5 w-3.5" />
                  {vehicle.seats}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5" />
                  {vehicle.luggage}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                {vehicle.bestFor}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[#e5e2dc] pt-4 text-xs text-[#243247] dark:border-[#1f2e47] dark:text-[#c7d0dd]">
                {vehicle.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-[#d96b16] dark:bg-[#f08a30]"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs text-[#647082] dark:text-[#8fa0b8]">
                {vehicle.rateNote}
              </p>

              <div className="mt-5 flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onBookVehicle(vehicle.name)}
                  className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#d96b16] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#bf590b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
                >
                  Book Now
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste Shri Shikharji Travels, I would like fare details for the ${vehicle.name} (${vehicle.seats}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Inquire on WhatsApp about ${vehicle.name}`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d6d2c9] bg-[#faf9f7] text-[#15803d] transition-colors hover:border-[#15803d] hover:bg-[#f0fdf4] dark:border-[#243552] dark:bg-[#0f1829] dark:text-[#4ade80] dark:hover:border-[#4ade80]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Custom fleet guidance */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#e5e2dc] bg-[#f4f2ee] p-6 dark:border-[#1f2e47] dark:bg-[#0f1829] sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-[#0f1e33] dark:text-white">
            Need multiple cars for a family or sangh?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
            Share your train arrival times and headcount on WhatsApp or via our booking form. We
            arrange coordinated sedans, SUVs, and Tempo Travellers with one point of contact.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onBookVehicle('Multi-Vehicle Group Charter')}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#0f1e33] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1e324d] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
        >
          Request Group Quote
        </button>
      </div>
    </div>
  );
};
