import { Reveal } from "@/components/Reveal";
import { SALON_CONFIG } from "@/config";

export default function NotFound() {
  return (
    <Reveal className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <div className="card-interactive p-8 sm:p-12">
        <h1 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-muted">
          Visit {SALON_CONFIG.businessName} at {SALON_CONFIG.address} or reach us on{" "}
          {SALON_CONFIG.phoneDisplay}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="/"
            className="btn-interactive inline-flex items-center justify-center rounded-full bg-gold-deep px-6 py-3 text-base font-semibold text-surface"
          >
            Back to Home
          </a>
        </div>
      </div>
    </Reveal>
  );
}
