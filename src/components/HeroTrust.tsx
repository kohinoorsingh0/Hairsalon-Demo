"use client";

import { useEffect, useState } from "react";
import { SALON_CONFIG } from "@/config";
import { StarIcon } from "@/components/Icons";

export function HeroTrust() {
  const targetRating = SALON_CONFIG.rating;
  const targetReviews = SALON_CONFIG.reviewsCount;
  const targetYears = Number.parseInt(SALON_CONFIG.experience, 10) || 35;

  const [rating, setRating] = useState<number>(targetRating);
  const [reviews, setReviews] = useState<number>(targetReviews);
  const [years, setYears] = useState<number>(targetYears);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    setRating(0);
    setReviews(0);
    setYears(0);

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setRating(Number((targetRating * eased).toFixed(1)));
      setReviews(Math.round(targetReviews * eased));
      setYears(Math.round(targetYears * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setRating(targetRating);
        setReviews(targetReviews);
        setYears(targetYears);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetRating, targetReviews, targetYears]);

  return (
    <div
      role="region"
      aria-label="Salon trust highlights"
      className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
    >
      <div className="card-interactive flex items-center gap-3 px-4 py-3.5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-pale text-gold-deep">
          <StarIcon className="h-5 w-5" />
        </span>
        <div>
          <p className="font-serif text-2xl font-bold leading-tight text-ink">
            {rating.toFixed(1)}
          </p>
          <p className="text-base text-muted">Star rating</p>
        </div>
      </div>

      <div className="card-interactive flex items-center gap-3 px-4 py-3.5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-pale font-serif text-xl font-bold text-gold-deep">
          {reviews}
        </span>
        <div>
          <p className="font-serif text-2xl font-bold leading-tight text-ink">
            {reviews} reviews
          </p>
          <p className="text-base text-muted">Verified rating</p>
        </div>
      </div>

      <div className="card-interactive flex items-center gap-3 px-4 py-3.5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-pale font-serif text-lg font-bold text-gold-deep">
          {years}
        </span>
        <div>
          <p className="font-serif text-2xl font-bold leading-tight text-ink">
            {years} yrs
          </p>
          <p className="text-base text-muted">Experience</p>
        </div>
      </div>
    </div>
  );
}
