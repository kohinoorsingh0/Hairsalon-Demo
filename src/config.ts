export const SALON_CONFIG = {
  name: "Lucy's Hair Salon",
  city: "Houston, TX",
  country: "USA",
  locationLabel: "Houston, TX, USA",
  phone: "+18328780201",
  phoneDisplay: "+1 (832) 878-0201",
  whatsappNumber: "18328780201",
  telHref: "tel:+18328780201",
  whatsappHref: "https://wa.me/18328780201",
  instagramHandle: "@lucylougg2",
  instagramUrl: "https://www.instagram.com/lucylougg2/",
  defaultPriceLabel: "Price on WhatsApp",
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) {
    return SALON_CONFIG.whatsappHref;
  }
  return `${SALON_CONFIG.whatsappHref}?text=${encodeURIComponent(message)}`;
}
