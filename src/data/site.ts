import { SALON_CONFIG, getWhatsAppUrl } from "@/config";

export type ServiceIconName =
  | "sparkles"
  | "wind"
  | "scissors"
  | "droplet"
  | "brush";

export interface SalonService {
  id: string;
  name: string;
  tagline: string;
  icon: ServiceIconName;
  whatsappHref: string;
}

export interface LookPickerOption {
  id: "balayage" | "blowout" | "colour" | "cut";
  chipLabel: string;
  title: string;
  description: string;
  photoLabel: string;
  whatsappHref: string;
}

export interface GalleryTile {
  id: string;
  label: string;
  category: string;
  imageSrc?: string;
  whatsappHref: string;
}

export interface BeforeAfterComparison {
  beforeLabel: string;
  afterLabel: string;
  beforeCaption: string;
  afterCaption: string;
  beforeImageSrc?: string;
  afterImageSrc?: string;
}

export interface InstagramPreviewTile {
  id: string;
  label: string;
  href: string;
  imageSrc?: string;
}

export const SITE_DATA: {
  business: {
    name: string;
    address: string;
    mapLink: string;
    timing: string;
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    telHref: string;
    whatsappHref: string;
    instagram: string;
    instagramUrl: string;
    rating: number;
    reviewsCount: number;
    experience: string;
  };
  highlights: readonly { label: string; value: string }[];
  services: readonly SalonService[];
  lookPicker: readonly LookPickerOption[];
  gallery: readonly GalleryTile[];
  beforeAfter: BeforeAfterComparison;
  instagramPreview: readonly InstagramPreviewTile[];
} = {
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
    {
      label: "Rating",
      value: `${SALON_CONFIG.rating.toFixed(1)} (${SALON_CONFIG.reviewsCount} reviews)`,
    },
    { label: "Experience", value: SALON_CONFIG.experience },
    { label: "Schedule", value: SALON_CONFIG.timing },
  ],
  services: [
    {
      id: "balayage",
      name: "Balayage",
      tagline: "Hand-painted dimension blended for soft, natural grow-out.",
      icon: "sparkles",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to get the price for Balayage."
      ),
    },
    {
      id: "brazilian-blowout",
      name: "Brazilian Blowout",
      tagline: "Smooth, frizz-controlled shine tailored to your hair texture.",
      icon: "wind",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to get the price for Brazilian Blowout."
      ),
    },
    {
      id: "haircut",
      name: "Haircut",
      tagline: "Precision shaping designed around your natural movement.",
      icon: "scissors",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to get the price for Haircut."
      ),
    },
    {
      id: "hair-colour",
      name: "Hair Colour",
      tagline: "Rich, custom-blended colour formulated for lasting tone.",
      icon: "droplet",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to get the price for Hair Colour."
      ),
    },
    {
      id: "styling",
      name: "Styling",
      tagline: "Polished blowouts and finishing for everyday or special events.",
      icon: "brush",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to get the price for Styling."
      ),
    },
  ] satisfies SalonService[],
  lookPicker: [
    {
      id: "balayage",
      chipLabel: "Balayage",
      title: "Balayage",
      description:
        "Sun-lit, hand-painted ribbons placed to brighten and frame your face with a seamless grow-out.",
      photoLabel: "Balayage Look",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to book Balayage and ask about pricing."
      ),
    },
    {
      id: "blowout",
      chipLabel: "Blowout",
      title: "Brazilian Blowout",
      description:
        "Sleek, humidity-resistant smoothness and radiant gloss crafted for Houston weather.",
      photoLabel: "Brazilian Blowout Look",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to book a Brazilian Blowout and ask about pricing."
      ),
    },
    {
      id: "colour",
      chipLabel: "Colour",
      title: "Hair Colour",
      description:
        "Custom full colour, root touch-ups, or dimensional tones mixed specifically for your hair.",
      photoLabel: "Hair Colour Look",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to book Hair Colour and ask about pricing."
      ),
    },
    {
      id: "cut",
      chipLabel: "Cut",
      title: "Haircut",
      description:
        "Balanced layers, clean lines, and a custom cut tailored to how you wear your hair daily.",
      photoLabel: "Haircut Look",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I would like to book a Haircut and ask about pricing."
      ),
    },
  ] satisfies LookPickerOption[],
  gallery: [
    {
      id: "gallery-balayage",
      label: "Balayage Finish",
      category: "Balayage",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I saw Balayage Finish in your gallery and would like to book."
      ),
    },
    {
      id: "gallery-blowout",
      label: "Brazilian Blowout",
      category: "Smoothing",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I saw Brazilian Blowout in your gallery and would like to book."
      ),
    },
    {
      id: "gallery-colour",
      label: "Custom Hair Colour",
      category: "Hair Colour",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I saw Custom Hair Colour in your gallery and would like to book."
      ),
    },
    {
      id: "gallery-haircut",
      label: "Precision Haircut",
      category: "Haircut",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I saw Precision Haircut in your gallery and would like to book."
      ),
    },
    {
      id: "gallery-styling",
      label: "Soft Waves & Styling",
      category: "Styling",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I saw Soft Waves & Styling in your gallery and would like to book."
      ),
    },
    {
      id: "gallery-transformation",
      label: "Salon Transformation",
      category: "Houston Salon",
      whatsappHref: getWhatsAppUrl(
        "Hi Lucy, I saw Salon Transformation in your gallery and would like to book."
      ),
    },
  ] satisfies GalleryTile[],
  beforeAfter: {
    beforeLabel: "Before",
    afterLabel: "After",
    beforeCaption: "Before — Photo coming soon",
    afterCaption: "After — Photo coming soon",
  },
  instagramPreview: [
    {
      id: "ig-1",
      label: `Balayage & Colour · ${SALON_CONFIG.instagram}`,
      href: SALON_CONFIG.instagramUrl,
    },
    {
      id: "ig-2",
      label: `Brazilian Blowouts · ${SALON_CONFIG.instagram}`,
      href: SALON_CONFIG.instagramUrl,
    },
    {
      id: "ig-3",
      label: `Cuts & Styling · ${SALON_CONFIG.instagram}`,
      href: SALON_CONFIG.instagramUrl,
    },
  ],
};
