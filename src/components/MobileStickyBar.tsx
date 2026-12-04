import { SALON_CONFIG } from "@/config";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export function MobileStickyBar() {
  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/35 bg-surface/95 px-4 py-2.5 shadow-[0_-8px_24px_-8px_rgba(31,27,22,0.14)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={SALON_CONFIG.telHref}
          className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold/65 bg-ivory px-4 text-base font-semibold text-ink"
        >
          <PhoneIcon className="h-5 w-5 text-gold-deep" />
          <span>Call</span>
        </a>
        <a
          href={SALON_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-interactive animate-whatsapp-pulse inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-deep px-4 text-base font-semibold text-surface"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
