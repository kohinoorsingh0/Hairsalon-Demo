"use client";

import { useEffect, useRef, useState } from "react";
import { SALON_CONFIG } from "@/config";
import { SITE_DATA } from "@/data/site";
import { InstagramIcon, ScissorsIcon, StarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export function ReviewsSection() {
  const targetRating = SALON_CONFIG.rating;
  const [displayRating, setDisplayRating] = useState<number>(targetRating);
  const counterRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = counterRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            observer.disconnect();

            const duration = 900;
            const start = performance.now();
            setDisplayRating(0);

            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayRating(Number((targetRating * eased).toFixed(1)));
              if (progress < 1) {
                rafId = requestAnimationFrame(tick);
              } else {
                setDisplayRating(targetRating);
              }
            };

            rafId = requestAnimationFrame(tick);
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetRating]);

  return (
    <Reveal
      id="reviews"
      as="section"
      className="mx-auto max-w-6xl border-t border-gold/20 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="rounded-2xl border border-gold/35 bg-gradient-to-br from-surface via-ivory to-ivory-soft p-6 shadow-[var(--shadow-soft)] sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div ref={counterRef} className="lg:col-span-6">
            <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
              Client Rating &amp; Instagram
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-4">
              <span className="font-serif text-6xl font-bold leading-none text-ink sm:text-7xl">
                {displayRating.toFixed(1)}
              </span>
              <div>
                <div
                  role="img"
                  aria-label={`${SALON_CONFIG.rating.toFixed(1)} out of 5 stars`}
                  className="flex items-center gap-1 text-gold-deep"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon key={index} className="h-6 w-6" />
                  ))}
                </div>
                <p className="mt-1.5 text-base font-semibold text-ink sm:text-lg">
                  {SALON_CONFIG.reviewsCount} Google Reviews
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">
              Read verified client reviews directly on Google or explore recent looks on{" "}
              {SALON_CONFIG.instagram}.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-6 lg:justify-end">
            <a
              href={SALON_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-deep px-6 py-3 text-base font-semibold text-surface shadow-xs hover:bg-ink"
            >
              <StarIcon className="h-5 w-5" />
              <span>Read Google Reviews</span>
            </a>

            <a
              href={SALON_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold/65 bg-surface px-6 py-3 text-base font-semibold text-ink hover:border-gold-deep hover:bg-gold-pale/60"
            >
              <InstagramIcon className="h-5 w-5 text-gold-deep" />
              <span>See work on Instagram {SALON_CONFIG.instagram}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 3-tile Instagram preview grid linking to @lucylougg2 */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
            Instagram Preview &middot; {SALON_CONFIG.instagram}
          </h3>
          <a
            href={SALON_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-gold-deep underline-offset-4 hover:underline"
          >
            <InstagramIcon className="h-5 w-5" />
            <span>Follow {SALON_CONFIG.instagram}</span>
          </a>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {SITE_DATA.instagramPreview.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.label} on Instagram`}
              className="card-interactive group flex min-h-[44px] flex-col overflow-hidden"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-surface via-ivory to-ivory-soft">
                {item.imageSrc ? (
                  <img
                    src={item.imageSrc}
                    alt={item.label}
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
                      {item.label}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-gold/20 bg-surface px-5 py-3.5">
                <span className="text-base font-medium text-ink">
                  {SALON_CONFIG.instagram}
                </span>
                <span className="inline-flex items-center gap-1.5 text-base font-semibold text-gold-deep">
                  <InstagramIcon className="h-4 w-4" />
                  <span>Open</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
