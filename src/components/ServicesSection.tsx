"use client";

import { useState } from "react";
import { SALON_CONFIG } from "@/config";
import { SITE_DATA, type LookPickerOption, type ServiceIconName } from "@/data/site";
import {
  BrushIcon,
  DropletIcon,
  ScissorsIcon,
  SparklesIcon,
  WhatsAppIcon,
  WindIcon,
} from "@/components/Icons";
import { IvoryPhotoBlock } from "@/components/IvoryPhotoBlock";
import { Reveal } from "@/components/Reveal";

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case "sparkles":
      return <SparklesIcon className="h-6 w-6" />;
    case "wind":
      return <WindIcon className="h-6 w-6" />;
    case "scissors":
      return <ScissorsIcon className="h-6 w-6" />;
    case "droplet":
      return <DropletIcon className="h-6 w-6" />;
    case "brush":
      return <BrushIcon className="h-6 w-6" />;
  }
}

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<LookPickerOption["id"]>(
    SITE_DATA.lookPicker[0].id
  );

  const selectedLook =
    SITE_DATA.lookPicker.find((item) => item.id === selectedId) ??
    SITE_DATA.lookPicker[0];

  return (
    <Reveal
      id="services"
      as="section"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="max-w-2xl">
        <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
          Services
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
          Tailored Hair Care, Crafted One-on-One
        </h2>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Every appointment is personalized to your hair. Message Lucy on WhatsApp for custom pricing.
        </p>
      </div>

      {/* 5 Service Cards */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SITE_DATA.services.map((service) => (
          <article
            key={service.id}
            className="card-interactive flex flex-col justify-between p-6"
          >
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep">
                <ServiceIcon name={service.icon} />
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                {service.name}
              </h3>
              <p className="mt-2 text-base text-muted">{service.tagline}</p>
            </div>

            <div className="mt-6">
              <a
                href={service.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/65 bg-ivory px-4 py-2.5 text-base font-semibold text-ink hover:border-gold-deep hover:bg-gold-pale/70"
              >
                <WhatsAppIcon className="h-5 w-5 text-gold-deep" />
                <span>Get Price on WhatsApp</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Look Picker */}
      <div className="mt-14 rounded-2xl border border-gold/30 bg-ivory-soft/75 p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
              Interactive Look Picker
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Choose a Look to Preview
            </h3>
          </div>

          <div
            role="group"
            aria-label="Choose a hair service look"
            className="flex flex-wrap gap-2.5"
          >
            {SITE_DATA.lookPicker.map((option) => {
              const isActive = option.id === selectedLook.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(option.id)}
                  className={`btn-interactive inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-base font-semibold ${
                    isActive
                      ? "bg-gold-deep text-surface shadow-xs"
                      : "border border-gold/55 bg-surface text-ink hover:border-gold-deep hover:bg-gold-pale/60"
                  }`}
                >
                  {option.chipLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={selectedLook.id}
          className="animate-fade-up mt-6 grid grid-cols-1 items-center gap-6 rounded-2xl border border-gold/30 bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-7 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <IvoryPhotoBlock
              label={selectedLook.photoLabel}
              sublabel={`${SALON_CONFIG.businessName} · ${SALON_CONFIG.timing}`}
              className="min-h-[220px] sm:min-h-[250px]"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-base font-medium tracking-[0.12em] text-gold-deep uppercase">
              Selected Service
            </p>
            <h4 className="mt-1 font-serif text-3xl font-bold text-ink sm:text-4xl">
              {selectedLook.title}
            </h4>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              {selectedLook.description}
            </p>

            <div className="mt-6">
              <a
                href={selectedLook.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gold-deep px-6 py-3 text-base font-semibold text-surface shadow-xs hover:bg-ink"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book {selectedLook.title} on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
