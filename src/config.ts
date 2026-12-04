export const SALON_CONFIG = {
  businessName: "Lucy's Hair Salon",
  city: "Houston, TX",
  country: "USA",
  locationLabel: "Houston, TX, USA",
  phone: "+18328780201",
  phoneDisplay: "+1 (832) 878-0201",
  whatsapp: "+18328780201",
  whatsappDigits: "18328780201",
  telHref: "tel:+18328780201",
  whatsappHref: "https://wa.me/18328780201",
  address: "1716 Washington Ave Unit A, Houston, TX 77007",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=1716+Washington+Ave+Unit+A%2C+Houston%2C+TX+77007",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lucy%27s+Hair+Salon+1716+Washington+Ave+Unit+A%2C+Houston%2C+TX+77007",
  timing: "By Appointment Only",
  instagram: "@lucylougg2",
  instagramUrl: "https://www.instagram.com/lucylougg2/",
  rating: 5.0,
  reviewsCount: 7,
  experience: "35 yrs",
  defaultPriceLabel: "Price on WhatsApp",
} as const;

export function getWhatsAppUrl(message?: string): string {
  if (!message) {
    return SALON_CONFIG.whatsappHref;
  }
  return `${SALON_CONFIG.whatsappHref}?text=${encodeURIComponent(message)}`;
}
