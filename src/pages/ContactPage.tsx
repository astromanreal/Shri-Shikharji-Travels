import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {
  BUSINESS,
  VEHICLES,
  buildWhatsAppUrl,
} from '../data/business';
import { SatelliteMap } from '../components/SatelliteMap';

interface ContactPageProps {
  initialVehicle?: string;
  initialDestination?: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  pickup: string;
  destination: string;
  vehicle: string;
  travelDate: string;
  passengers: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  pickup?: string;
  destination?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialVehicle = '',
  initialDestination = '',
}) => {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    pickup: 'Parasnath Railway Station',
    destination: initialDestination || 'Madhuban Main Rd Dharamshala',
    vehicle: initialVehicle || VEHICLES[0].name,
    travelDate: '',
    passengers: '4',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialVehicle) {
      setForm((prev) => ({ ...prev, vehicle: initialVehicle }));
    }
  }, [initialVehicle]);

  useEffect(() => {
    if (initialDestination) {
      setForm((prev) => ({ ...prev, destination: initialDestination }));
    }
  }, [initialDestination]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.pickup.trim()) {
      nextErrors.pickup = 'Please specify a pickup location.';
    }
    if (!form.destination.trim()) {
      nextErrors.destination = 'Please specify your destination.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildBookingMessage = () => {
    const lines = [
      'Namaste Shri Shikharji Travels, I would like to book a ride:',
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Pickup: ${form.pickup.trim()}`,
      `Destination: ${form.destination.trim()}`,
      `Vehicle: ${form.vehicle}`,
      `Passengers: ${form.passengers}`,
    ];
    if (form.travelDate) {
      lines.push(`Date/Time: ${form.travelDate}`);
    }
    if (form.notes.trim()) {
      lines.push(`Notes: ${form.notes.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-[#d6d2c9] bg-[#faf9f7] px-3.5 py-2.5 text-sm text-[#0f1e33] placeholder-[#7c8796] transition-colors focus:border-[#d96b16] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d96b16]/20 dark:border-[#243552] dark:bg-[#0f1829] dark:text-[#f3f5f8] dark:placeholder-[#6f8099] dark:focus:border-[#f08a30] dark:focus:bg-[#121c2e] dark:focus:ring-[#f08a30]/20';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
          Contact &amp; Booking
        </p>
        <h1
          className="font-display mt-2 font-semibold leading-tight tracking-tight text-[#0f1e33] dark:text-white"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
        >
          Book a ride or reach our 24/7 desk
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
          Call or message us directly for instant confirmation, or submit your trip details below
          to send a pre-filled WhatsApp booking request.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Direct contact details column */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#e5e2dc] bg-white p-6 dark:border-[#1f2e47] dark:bg-[#121c2e]">
            <h2 className="font-display text-xl font-semibold text-[#0f1e33] dark:text-white">
              {BUSINESS.name}
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                <div>
                  <dt className="font-semibold text-[#0f1e33] dark:text-white">Address</dt>
                  <dd className="mt-0.5 text-[#4e5b6d] dark:text-[#a4b0c2]">{BUSINESS.address}</dd>
                  <dd className="mt-0.5 text-xs tabular-nums text-[#647082] dark:text-[#8694a9]">
                    Coordinates: {BUSINESS.coordinates.display}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                <div>
                  <dt className="font-semibold text-[#0f1e33] dark:text-white">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-medium tabular-nums text-[#0f1e33] transition-colors hover:text-[#d96b16] dark:text-[#f3f5f8] dark:hover:text-[#f08a30]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b16] dark:text-[#f08a30]" />
                <div>
                  <dt className="font-semibold text-[#0f1e33] dark:text-white">Operating Hours</dt>
                  <dd className="mt-0.5 text-[#4e5b6d] dark:text-[#a4b0c2]">{BUSINESS.hours}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#d96b16] text-[#d96b16] dark:fill-[#f08a30] dark:text-[#f08a30]" />
                <div>
                  <dt className="font-semibold text-[#0f1e33] dark:text-white">Google Rating</dt>
                  <dd className="mt-0.5 tabular-nums text-[#4e5b6d] dark:text-[#a4b0c2]">
                    {BUSINESS.rating}/5 based on {BUSINESS.reviewCount} Google reviews
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-[#e5e2dc] pt-5 dark:border-[#1f2e47] sm:flex-row">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0f1e33] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e324d] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#15803d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>

        {/* Booking / Inquiry Form column */}
        <div className="rounded-xl border border-[#e5e2dc] bg-white p-6 dark:border-[#1f2e47] dark:bg-[#121c2e] sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fef3e8] text-[#d96b16] dark:bg-[#1e2d47] dark:text-[#f08a30]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-semibold text-[#0f1e33] dark:text-white">
                Inquiry ready for confirmation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4e5b6d] dark:text-[#a4b0c2]">
                Thank you, {form.fullName}. For the fastest vehicle assignment—especially for
                same-day or Parasnath Station pickups—send these details straight to our WhatsApp
                desk or give us a call at{' '}
                <span className="font-semibold tabular-nums text-[#0f1e33] dark:text-white">
                  {BUSINESS.phoneDisplay}
                </span>
                .
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-[#e5e2dc] bg-[#faf9f7] p-4 text-sm dark:border-[#1f2e47] dark:bg-[#0f1829] sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#647082] dark:text-[#8694a9]">Pickup</dt>
                  <dd className="font-medium text-[#0f1e33] dark:text-white">{form.pickup}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#647082] dark:text-[#8694a9]">Destination</dt>
                  <dd className="font-medium text-[#0f1e33] dark:text-white">
                    {form.destination}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#647082] dark:text-[#8694a9]">Vehicle</dt>
                  <dd className="font-medium text-[#0f1e33] dark:text-white">{form.vehicle}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#647082] dark:text-[#8694a9]">Passengers</dt>
                  <dd className="font-medium tabular-nums text-[#0f1e33] dark:text-white">
                    {form.passengers}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(buildBookingMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#15803d] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Details on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#d6d2c9] bg-white px-5 text-sm font-semibold text-[#0f1e33] transition-colors hover:border-[#d96b16] dark:border-[#243552] dark:bg-[#0f1829] dark:text-[#f3f5f8]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Dispatch</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer whitespace-nowrap px-3 py-2 text-sm font-medium text-[#4e5b6d] transition-colors hover:text-[#0f1e33] dark:text-[#a4b0c2] dark:hover:text-white"
                >
                  Edit Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="font-display text-2xl font-semibold text-[#0f1e33] dark:text-white">
                Request a booking quote
              </h2>
              <p className="mt-1 text-sm text-[#4e5b6d] dark:text-[#a4b0c2]">
                All fields marked * are required. No payment needed to inquire.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`${inputClass} tabular-nums`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pickup"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Pickup Location *
                  </label>
                  <input
                    id="pickup"
                    name="pickup"
                    type="text"
                    value={form.pickup}
                    onChange={handleChange}
                    placeholder="e.g., Parasnath Railway Station"
                    className={inputClass}
                  />
                  {errors.pickup && (
                    <p className="mt-1 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]">
                      {errors.pickup}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="destination"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Drop / Destination *
                  </label>
                  <input
                    id="destination"
                    name="destination"
                    type="text"
                    value={form.destination}
                    onChange={handleChange}
                    placeholder="e.g., Madhuban / Ranchi Airport"
                    className={inputClass}
                  />
                  {errors.destination && (
                    <p className="mt-1 text-xs font-medium text-[#b91c1c] dark:text-[#f87171]">
                      {errors.destination}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vehicle"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Preferred Vehicle
                  </label>
                  <select
                    id="vehicle"
                    name="vehicle"
                    value={form.vehicle}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {VEHICLES.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} ({v.seats})
                      </option>
                    ))}
                    <option value="Multi-Vehicle Group Charter">
                      Multi-Vehicle Group Charter
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="passengers"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Number of Passengers
                  </label>
                  <input
                    id="passengers"
                    name="passengers"
                    type="number"
                    min="1"
                    max="60"
                    value={form.passengers}
                    onChange={handleChange}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="travelDate"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Pickup Date &amp; Approximate Time (optional)
                  </label>
                  <input
                    id="travelDate"
                    name="travelDate"
                    type="datetime-local"
                    value={form.travelDate}
                    onChange={handleChange}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-[#0f1e33] dark:text-[#e2e8f0]"
                  >
                    Train Number / Special Notes (optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Share train number, dharamshala name, luggage details, or return plan."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#d96b16] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#bf590b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45]"
                >
                  Prepare Booking Inquiry
                </button>
                <span className="text-xs text-[#647082] dark:text-[#8694a9]">
                  Instant dispatch also available at {BUSINESS.phoneDisplay}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Satellite View Google Map */}
      <section className="mt-14 lg:mt-16">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#d96b16] dark:text-[#f08a30]">
              Satellite Map View · Zoom Level 17
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#0f1e33] dark:text-white sm:text-3xl">
              Office location on Madhuban Main Road
            </h2>
          </div>
          <span className="text-xs tabular-nums text-[#4e5b6d] dark:text-[#a4b0c2]">
            {BUSINESS.coordinates.display}
          </span>
        </div>
        <SatelliteMap heightClass="h-80 sm:h-96 lg:h-[440px]" />
      </section>
    </div>
  );
};
