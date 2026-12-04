"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SALON_CONFIG, getWhatsAppUrl } from "@/config";
import { SITE_DATA } from "@/data/site";
import {
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
}

function normalizeUsTenDigits(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  const tenDigits =
    digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return /^\d{10}$/.test(tenDigits) ? tenDigits : null;
}

function formatUsPhone(tenDigits: string): string {
  return `(${tenDigits.slice(0, 3)}) ${tenDigits.slice(3, 6)}-${tenDigits.slice(6)}`;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SITE_DATA.services[0].name);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [mapVisible, setMapVisible] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = mapContainerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setMapVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setMapVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const mapEmbedUrl =
    "https://maps.google.com/maps?q=1716%20Washington%20Ave%20Unit%20A%2C%20Houston%2C%20TX%2077007&t=&z=15&ie=UTF8&iwloc=&output=embed";

  const finalBookingUrl = getWhatsAppUrl(
    "Hi Lucy, I would like to book an appointment."
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const validPhone = normalizeUsTenDigits(phone);

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!validPhone) {
      nextErrors.phone = "Please enter a valid 10-digit US phone number.";
    }
    if (!service) {
      nextErrors.service = "Please choose a service.";
    }
    if (!preferredDate) {
      nextErrors.preferredDate = "Please pick a preferred date.";
    }

    if (Object.keys(nextErrors).length > 0 || !validPhone) {
      setErrors(nextErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});

    const formattedMessage = [
      `Hi Lucy, I would like to request an appointment at ${SALON_CONFIG.businessName}.`,
      `Name: ${trimmedName}`,
      `Phone: ${formatUsPhone(validPhone)}`,
      `Service: ${service}`,
      `Preferred Date: ${preferredDate}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = getWhatsAppUrl(formattedMessage);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Reveal
        id="contact"
        as="section"
        className="mx-auto max-w-6xl border-t border-gold/20 px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="max-w-2xl">
          <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
            Appointments &amp; Location
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Request Your Appointment
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Send your preferred service and date directly to Lucy on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Booking Form */}
          <div className="rounded-2xl border border-gold/35 bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:col-span-6">
            <h3 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Book via WhatsApp
            </h3>

            {submittedUrl ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-gold/45 bg-ivory p-6 text-center"
              >
                <div className="animate-check-pop mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold-pale text-gold-deep">
                  <CheckCircleIcon className="h-9 w-9" />
                </div>
                <h4 className="mt-4 font-serif text-2xl font-bold text-ink">
                  Request Ready for WhatsApp
                </h4>
                <p className="mt-2 text-base text-muted">
                  Your details are pre-filled. If WhatsApp did not open automatically, tap below.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-deep px-6 py-3 text-base font-semibold text-surface hover:bg-ink"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Open WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="btn-interactive inline-flex min-h-[48px] items-center justify-center rounded-full border border-gold/60 bg-surface px-5 py-3 text-base font-semibold text-ink hover:bg-gold-pale/60"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-base font-semibold text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "booking-name-error" : undefined}
                    placeholder="Your full name"
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-gold/45 bg-ivory px-4 py-2.5 text-base text-ink placeholder:text-muted/70"
                  />
                  {errors.name ? (
                    <p
                      id="booking-name-error"
                      className="mt-1.5 text-base font-medium text-gold-deep"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-base font-semibold text-ink"
                  >
                    Phone (10-digit US)
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                    placeholder="(832) 555-0199"
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-gold/45 bg-ivory px-4 py-2.5 text-base text-ink placeholder:text-muted/70"
                  />
                  {errors.phone ? (
                    <p
                      id="booking-phone-error"
                      className="mt-1.5 text-base font-medium text-gold-deep"
                    >
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-base font-semibold text-ink"
                  >
                    Service
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "booking-service-error" : undefined
                    }
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-gold/45 bg-ivory px-4 py-2.5 text-base text-ink"
                  >
                    {SITE_DATA.services.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p
                      id="booking-service-error"
                      className="mt-1.5 text-base font-medium text-gold-deep"
                    >
                      {errors.service}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-base font-semibold text-ink"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={
                      errors.preferredDate ? "booking-date-error" : undefined
                    }
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-gold/45 bg-ivory px-4 py-2.5 text-base text-ink"
                  />
                  {errors.preferredDate ? (
                    <p
                      id="booking-date-error"
                      className="mt-1.5 text-base font-medium text-gold-deep"
                    >
                      {errors.preferredDate}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-base font-semibold text-ink"
                  >
                    Message (optional)
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share preferred time of day or hair notes"
                    className="mt-2 w-full rounded-xl border border-gold/45 bg-ivory px-4 py-3 text-base text-ink placeholder:text-muted/70"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gold-deep px-6 py-3 text-base font-semibold text-surface shadow-xs hover:bg-ink"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Send Request on WhatsApp</span>
                </button>
              </form>
            )}
          </div>

          {/* Timing, Address, & Google Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="card-interactive p-6 sm:p-8">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-base font-medium text-muted">Hours</p>
                    <p className="mt-0.5 font-serif text-2xl font-bold text-ink">
                      {SALON_CONFIG.timing}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-gold/20 pt-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-base font-medium text-muted">Address</p>
                    <p className="mt-0.5 text-base font-semibold text-ink sm:text-lg">
                      {SALON_CONFIG.address}
                    </p>
                    <a
                      href={SALON_CONFIG.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[44px] items-center text-base font-semibold text-gold-deep underline-offset-4 hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-gold/20 pt-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-base font-medium text-muted">
                      Call or WhatsApp
                    </p>
                    <a
                      href={SALON_CONFIG.telHref}
                      className="mt-0.5 inline-flex min-h-[44px] items-center text-base font-semibold text-ink underline-offset-4 hover:text-gold-deep hover:underline sm:text-lg"
                    >
                      {SALON_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={mapContainerRef}
              className="overflow-hidden rounded-2xl border border-gold/35 bg-surface shadow-[var(--shadow-soft)]"
            >
              {mapVisible ? (
                <iframe
                  title={`Map of ${SALON_CONFIG.businessName} at ${SALON_CONFIG.address}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 sm:h-80"
                />
              ) : (
                <div className="flex h-72 flex-col items-center justify-center bg-gradient-to-br from-surface via-ivory to-ivory-soft p-6 text-center sm:h-80">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep">
                    <MapPinIcon className="h-6 w-6" />
                  </span>
                  <p className="mt-3 font-serif text-2xl font-semibold text-ink">
                    {SALON_CONFIG.businessName}
                  </p>
                  <p className="mt-1 text-base text-muted">{SALON_CONFIG.address}</p>
                  <a
                    href={SALON_CONFIG.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-interactive mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold/60 bg-surface px-5 py-2 text-base font-semibold text-ink hover:bg-gold-pale/60"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Final Pulsing CTA */}
      <Reveal
        as="section"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20"
      >
        <div className="rounded-2xl border border-gold/40 bg-gradient-to-br from-surface via-gold-pale/45 to-ivory-soft p-8 text-center shadow-[var(--shadow-soft)] sm:p-12">
          <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
            {SALON_CONFIG.timing}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Ready for Your Next Look?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted sm:text-lg">
            {SALON_CONFIG.businessName} &middot; {SALON_CONFIG.address}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={finalBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive animate-whatsapp-pulse inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gold-deep px-8 py-3.5 text-base font-semibold text-surface shadow-xs hover:bg-ink sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Book Your Appointment</span>
            </a>

            <a
              href={SALON_CONFIG.telHref}
              className="btn-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-gold/65 bg-surface px-7 py-3.5 text-base font-semibold text-ink hover:border-gold-deep hover:bg-gold-pale/60 sm:w-auto"
            >
              <PhoneIcon className="h-5 w-5 text-gold-deep" />
              <span>Call {SALON_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </>
  );
}
