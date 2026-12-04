import { SALON_CONFIG } from "@/config";
import { Reveal } from "@/components/Reveal";
import {
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  ScissorsIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export function Footer() {
  return (
    <Reveal
      as="footer"
      className="border-t border-gold/30 bg-ivory-soft/85 pt-12 pb-28 text-ink md:pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-gold-pale text-gold-deep">
                <ScissorsIcon className="h-5 w-5" />
              </span>
              <span className="font-serif text-2xl font-bold tracking-[0.12em] text-ink">
                LUCY&apos;S
              </span>
            </div>
            <p className="text-base font-medium text-ink">{SALON_CONFIG.businessName}</p>
            <p className="text-base text-muted">
              {SALON_CONFIG.experience} experience &middot; {SALON_CONFIG.timing}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface px-4 py-2 text-base font-medium text-ink shadow-xs">
              <StarIcon className="h-5 w-5 text-gold-deep" />
              <span>
                {SALON_CONFIG.rating.toFixed(1)} ({SALON_CONFIG.reviewsCount} reviews)
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-ink">Visit</h2>
            <a
              href={SALON_CONFIG.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-start gap-2.5 text-base text-ink underline-offset-4 transition-colors duration-200 hover:text-gold-deep hover:underline"
            >
              <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
              <span>{SALON_CONFIG.address}</span>
            </a>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-ink">Connect</h2>
            <div className="flex flex-col gap-1">
              <a
                href={SALON_CONFIG.telHref}
                className="inline-flex min-h-[44px] items-center gap-2.5 text-base text-ink underline-offset-4 transition-colors duration-200 hover:text-gold-deep hover:underline"
              >
                <PhoneIcon className="h-5 w-5 shrink-0 text-gold-deep" />
                <span>{SALON_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SALON_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 text-base text-ink underline-offset-4 transition-colors duration-200 hover:text-gold-deep hover:underline"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-gold-deep" />
                <span>WhatsApp {SALON_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SALON_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 text-base text-ink underline-offset-4 transition-colors duration-200 hover:text-gold-deep hover:underline"
              >
                <InstagramIcon className="h-5 w-5 shrink-0 text-gold-deep" />
                <span>{SALON_CONFIG.instagram}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gold/25 pt-6 text-base text-muted">
          <p>{SALON_CONFIG.businessName} &middot; Houston, TX</p>
        </div>
      </div>
    </Reveal>
  );
}
