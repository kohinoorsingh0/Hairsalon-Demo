"use client";

import { useEffect, useState } from "react";
import { SALON_CONFIG } from "@/config";
import { SITE_DATA, type GalleryTile } from "@/data/site";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CloseIcon, ScissorsIcon, WhatsAppIcon } from "@/components/Icons";
import { IvoryPhotoBlock } from "@/components/IvoryPhotoBlock";
import { Reveal } from "@/components/Reveal";

export function GallerySection() {
  const [activeTile, setActiveTile] = useState<GalleryTile | null>(null);

  useEffect(() => {
    if (!activeTile) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveTile(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTile]);

  return (
    <Reveal
      id="gallery"
      as="section"
      className="mx-auto max-w-6xl border-t border-gold/20 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="max-w-2xl">
        <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
          Gallery
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
          Crafted Looks &amp; Studio Highlights
        </h2>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Tap any tile to enlarge. Drag the slider below to compare Before and After.
        </p>
      </div>

      {/* 6 Gallery Tiles */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SITE_DATA.gallery.map((tile) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => setActiveTile(tile)}
            aria-label={`Enlarge ${tile.label}`}
            className="card-interactive group flex min-h-[44px] flex-col overflow-hidden text-left"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-surface via-ivory to-ivory-soft">
              {tile.imageSrc ? (
                <img
                  src={tile.imageSrc}
                  alt={tile.label}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out md:group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center transition-transform duration-300 ease-out md:group-hover:scale-105">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[12px] border border-gold/25"
                  />
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep shadow-xs">
                    <ScissorsIcon className="h-7 w-7" />
                  </span>
                  <p className="mt-3 font-serif text-xl font-semibold text-ink">
                    {tile.label}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-gold/20 bg-surface px-5 py-4">
              <div>
                <p className="font-serif text-xl font-semibold text-ink">
                  {tile.label}
                </p>
                <p className="text-base text-muted">{tile.category}</p>
              </div>
              <span className="shrink-0 rounded-full border border-gold/45 bg-ivory px-3 py-1 text-base font-medium text-gold-deep">
                View
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Before / After Comparison Slider */}
      <BeforeAfterSlider comparison={SITE_DATA.beforeAfter} />

      {/* Tap-to-Enlarge Lightbox Modal */}
      {activeTile ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeTile.label}
          onClick={() => setActiveTile(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="animate-fade-up relative w-full max-w-xl rounded-2xl border border-gold/45 bg-surface p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-base font-medium tracking-[0.12em] text-gold-deep uppercase">
                  {activeTile.category}
                </p>
                <h3 className="mt-1 font-serif text-3xl font-bold text-ink">
                  {activeTile.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTile(null)}
                aria-label="Close enlarged view"
                className="btn-interactive inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/55 bg-ivory text-ink hover:bg-gold-pale/60"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              {activeTile.imageSrc ? (
                <img
                  src={activeTile.imageSrc}
                  alt={activeTile.label}
                  className="aspect-[4/3] w-full rounded-2xl border border-gold/30 object-cover"
                />
              ) : (
                <IvoryPhotoBlock
                  label={activeTile.label}
                  sublabel={`${SALON_CONFIG.businessName} · ${SALON_CONFIG.city}`}
                  className="aspect-[4/3] w-full"
                />
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setActiveTile(null)}
                className="btn-interactive inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold/60 bg-ivory px-5 py-2.5 text-base font-semibold text-ink"
              >
                Close
              </button>
              <a
                href={activeTile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gold-deep px-6 py-2.5 text-base font-semibold text-surface hover:bg-ink"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </Reveal>
  );
}
