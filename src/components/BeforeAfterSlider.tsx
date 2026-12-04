"use client";

import { useCallback, useRef, useState } from "react";
import { SALON_CONFIG } from "@/config";
import type { BeforeAfterComparison } from "@/data/site";
import { MoveHorizontalIcon, ScissorsIcon } from "@/components/Icons";

interface BeforeAfterSliderProps {
  comparison: BeforeAfterComparison;
}

const MIN_POSITION = 5;
const MAX_POSITION = 95;

function clampPosition(value: number): number {
  return Math.min(MAX_POSITION, Math.max(MIN_POSITION, value));
}

export function BeforeAfterSlider({ comparison }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(nextPercent));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => clampPosition(prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => clampPosition(prev + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(MIN_POSITION);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(MAX_POSITION);
    }
  };

  return (
    <div className="mt-14 rounded-2xl border border-gold/30 bg-ivory-soft/75 p-5 shadow-xs sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
            Transformation Slider
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
            Before &amp; After Comparison
          </h3>
        </div>
        <p className="text-base text-muted">
          Drag left or right to compare
        </p>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mt-6 aspect-[4/3] w-full cursor-ew-resize touch-none overflow-hidden rounded-2xl border border-gold/40 bg-surface shadow-[var(--shadow-soft)] select-none sm:aspect-[16/9]"
      >
        {/* Right / After layer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface via-gold-pale/55 to-ivory-soft p-6 text-center">
          {comparison.afterImageSrc ? (
            <img
              src={comparison.afterImageSrc}
              alt={comparison.afterCaption}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-surface text-gold-deep shadow-xs sm:h-16 sm:w-16">
                <ScissorsIcon className="h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <p className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                {comparison.afterLabel}
              </p>
              <p className="mt-1 text-base text-muted">
                {comparison.afterCaption}
              </p>
            </>
          )}
          <span className="absolute top-4 right-4 rounded-full border border-gold/55 bg-gold-deep px-4 py-1.5 text-base font-semibold text-surface shadow-xs">
            {comparison.afterLabel}
          </span>
        </div>

        {/* Left / Before layer (clipped) */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-ivory-soft via-ivory to-ivory-soft p-6 text-center"
        >
          {comparison.beforeImageSrc ? (
            <img
              src={comparison.beforeImageSrc}
              alt={comparison.beforeCaption}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep shadow-xs sm:h-16 sm:w-16">
                <ScissorsIcon className="h-7 w-7 sm:h-8 sm:w-8" />
              </span>
              <p className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                {comparison.beforeLabel}
              </p>
              <p className="mt-1 text-base text-muted">
                {comparison.beforeCaption}
              </p>
            </>
          )}
          <span className="absolute top-4 left-4 rounded-full border border-gold/55 bg-surface px-4 py-1.5 text-base font-semibold text-ink shadow-xs">
            {comparison.beforeLabel}
          </span>
        </div>

        {/* Divider line + 44px drag handle */}
        <div
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
        >
          <div className="mx-auto h-full w-[2px] bg-gold shadow-[0_0_8px_rgba(31,27,22,0.25)]" />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Before and after comparison slider"
            aria-valuemin={MIN_POSITION}
            aria-valuemax={MAX_POSITION}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-surface text-gold-deep shadow-[0_6px_18px_rgba(31,27,22,0.2)] transition-transform duration-150 focus-visible:scale-105"
          >
            <MoveHorizontalIcon className="h-5 w-5" />
          </div>
        </div>
      </div>

      <p className="mt-3 text-base text-muted">
        {SALON_CONFIG.businessName} &middot; Real client photos will appear here once provided.
      </p>
    </div>
  );
}
