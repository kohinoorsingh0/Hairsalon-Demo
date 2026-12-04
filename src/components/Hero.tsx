import { SALON_CONFIG, getWhatsAppUrl } from "@/config";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { IvoryPhotoBlock } from "@/components/IvoryPhotoBlock";
import { HeroTrust } from "@/components/HeroTrust";
import { Reveal } from "@/components/Reveal";

const HEADLINE_WORDS = [
  { text: "Beautiful", highlight: true },
  { text: "Hair,", highlight: true },
  { text: "Made", highlight: false },
  { text: "Just", highlight: false },
  { text: "For", highlight: false },
  { text: "You.", highlight: false },
] as const;

export function Hero() {
  const whatsappBookingHref = getWhatsAppUrl(
    "Hi Lucy, I want to book an appointment"
  );

  return (
    <Reveal
      id="home"
      as="section"
      className="w-full border-b border-gold/25 bg-gradient-to-b from-ivory via-ivory to-ivory-soft/75"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="text-base font-medium tracking-[0.14em] text-gold-deep uppercase">
            {SALON_CONFIG.businessName} &middot; {SALON_CONFIG.city}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {HEADLINE_WORDS.map((word, index) => (
              <span key={`${word.text}-${index}`}>
                <span
                  style={{ animationDelay: `${index * 75}ms` }}
                  className={`animate-fade-up inline-block ${
                    word.highlight
                      ? "text-gold-deep underline decoration-gold/60 decoration-2 underline-offset-8"
                      : "text-ink"
                  }`}
                >
                  {word.text}
                </span>
                {index < HEADLINE_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          {/* Gold shimmer line under headline */}
          <div
            aria-hidden="true"
            className="animate-shimmer mt-5 h-[2px] w-48 rounded-full bg-gradient-to-r from-transparent via-gold to-gold-light sm:w-64"
          />

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            35 years of experience. By appointment only. Balayage &amp; Brazilian
            blowout specialist in Houston.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={SALON_CONFIG.telHref}
              className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-gold/70 bg-surface px-6 py-3 text-base font-semibold text-ink shadow-xs hover:border-gold-deep hover:bg-gold-pale/60"
            >
              <PhoneIcon className="h-5 w-5 text-gold-deep" />
              <span>Call Now</span>
            </a>

            <a
              href={whatsappBookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gold-deep px-7 py-3 text-base font-semibold text-surface shadow-xs hover:bg-ink"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Book on WhatsApp</span>
            </a>
          </div>

          <HeroTrust />
        </div>

        <div className="lg:col-span-5">
          <IvoryPhotoBlock
            label={SALON_CONFIG.businessName}
            sublabel={`${SALON_CONFIG.timing} · ${SALON_CONFIG.city}`}
            className="min-h-[280px] sm:min-h-[340px] lg:min-h-[420px]"
          />
        </div>
      </div>
    </Reveal>
  );
}
