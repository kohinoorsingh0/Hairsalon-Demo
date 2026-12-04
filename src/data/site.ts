import { SALON_CONFIG, getWhatsAppUrl } from "@/config";

export interface SalonService {
  id: string;
  name: string;
  price: string;
  whatsappHref: string;
  image?: string;
}

export const SITE_DATA = {
  business: {
    name: SALON_CONFIG.businessName,
    address: SALON_CONFIG.address,
    mapLink: SALON_CONFIG.mapLink,
    timing: SALON_CONFIG.timing,
    phone: SALON_CONFIG.phone,
    phoneDisplay: SALON_CONFIG.phoneDisplay,
    whatsapp: SALON_CONFIG.whatsapp,
    telHref: SALON_CONFIG.telHref,
    whatsappHref: SALON_CONFIG.whatsappHref,
    instagram: SALON_CONFIG.instagram,
    instagramUrl: SALON_CONFIG.instagramUrl,
    rating: SALON_CONFIG.rating,
    reviewsCount: SALON_CONFIG.reviewsCount,
    experience: SALON_CONFIG.experience,
  },
  highlights: [
    { label: "Rating", value: `${SALON_CONFIG.rating.toFixed(1)} (${SALON_CONFIG.reviewsCount} reviews)` },
    { label: "Experience", value: SALON_CONFIG.experience },
    { label: "Schedule", value: SALON_CONFIG.timing },
  ],
  services: [
    {
      id: "haircuts-styling",
      name: "Haircuts & Styling",
      price: SALON_CONFIG.defaultPriceLabel,
      whatsappHref: getWhatsAppUrl(
        `Hi ${SALON_CONFIG.businessName}, I would like to ask about Haircuts & Styling.`
      ),
    },
    {
      id: "color-highlights",
      name: "Hair Color & Highlights",
      price: SALON_CONFIG.defaultPriceLabel,
      whatsappHref: getWhatsAppUrl(
        `Hi ${SALON_CONFIG.businessName}, I would like to ask about Hair Color & Highlights.`
      ),
    },
    {
      id: "blowouts-silk-press",
      name: "Blowouts & Silk Press",
      price: SALON_CONFIG.defaultPriceLabel,
      whatsappHref: getWhatsAppUrl(
        `Hi ${SALON_CONFIG.businessName}, I would like to ask about Blowouts & Silk Press.`
      ),
    },
    {
      id: "hair-treatments",
      name: "Deep Conditioning & Treatments",
      price: SALON_CONFIG.defaultPriceLabel,
      whatsappHref: getWhatsAppUrl(
        `Hi ${SALON_CONFIG.businessName}, I would like to ask about Deep Conditioning & Treatments.`
      ),
    },
    {
      id: "special-occasion",
      name: "Special Occasion Styling",
      price: SALON_CONFIG.defaultPriceLabel,
      whatsappHref: getWhatsAppUrl(
        `Hi ${SALON_CONFIG.businessName}, I would like to ask about Special Occasion Styling.`
      ),
    },
  ] satisfies SalonService[],
} as const;
