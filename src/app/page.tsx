import { Reveal } from "@/components/Reveal";
import { SALON_CONFIG } from "@/config";

export default function HomePage() {
  return (
    <Reveal id="home" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="card-interactive p-8 sm:p-12">
        <p className="text-base font-medium tracking-[0.16em] text-gold-deep uppercase">
          {SALON_CONFIG.timing}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-ink sm:text-6xl">
          {SALON_CONFIG.businessName}
        </h1>
        <p className="mt-4 text-base text-muted">{SALON_CONFIG.address}</p>
      </div>
    </Reveal>
  );
}
