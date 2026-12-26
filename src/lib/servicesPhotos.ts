import hero960 from "@/assets/services/services-hero-960.webp.asset.json";
import hero1600 from "@/assets/services/services-hero-1600.webp.asset.json";
import hero2560 from "@/assets/services/services-hero-2560.webp.asset.json";
import social1200 from "@/assets/services/services-social-1200.webp.asset.json";
import hourly from "@/assets/services/service-hourly.webp.asset.json";
import privateChauffeur from "@/assets/services/service-private.webp.asset.json";
import business from "@/assets/services/service-business.webp.asset.json";
import longDistance from "@/assets/services/service-long-distance.webp.asset.json";
import nightlife from "@/assets/services/service-nightlife.webp.asset.json";
import wedding from "@/assets/services/service-wedding.webp.asset.json";
import casino from "@/assets/services/service-casino.webp.asset.json";
import birthday from "@/assets/services/service-birthday.webp.asset.json";

export const SERVICES_HERO = {
  small: hero960.url,
  medium: hero1600.url,
  large: hero2560.url,
  alt: "Illustrative European airport arrivals scene with travellers, a chauffeur and three black premium vehicles",
};

export const SERVICES_SOCIAL_IMAGE = social1200.url;

export const GENERATED_SERVICE_IMAGES = {
  hourly: {
    src: hourly.url,
    alt: "Illustrative chauffeur waiting beside a black premium sedan outside a European hotel",
  },
  private: {
    src: privateChauffeur.url,
    alt: "Illustrative private chauffeur opening the rear door of a black premium sedan",
  },
  business: {
    src: business.url,
    alt: "Illustrative business traveller approaching a chauffeur and black sedan outside modern offices",
  },
  longDistance: {
    src: longDistance.url,
    alt: "Illustrative black premium sedan travelling along a scenic European mountain road",
  },
  nightlife: {
    src: nightlife.url,
    alt: "Illustrative black premium van outside an illuminated European evening venue",
  },
  wedding: {
    src: wedding.url,
    alt: "Illustrative wedding couple beside a black premium sedan with subtle floral decoration",
  },
  casino: {
    src: casino.url,
    alt: "Illustrative black premium sedan and chauffeur outside an elegant evening venue",
  },
  birthday: {
    src: birthday.url,
    alt: "Illustrative celebration guests with a small gift beside a black premium van",
  },
} as const;

const SOURCE = "https://europeairporttaxi.com/services/";
const generatedCredit = (id: string, title: string) => ({
  id,
  title,
  credit: "Lovable AI image generation",
  license:
    "Generated illustrative image; not a photograph of real customers, employees or fleet operations",
  source: SOURCE,
  sourceLabel: "Services page illustration context",
  changes: "One approved generation, cropped or resized locally and converted to optimised WebP",
});

/** Nine generated scenes; responsive and social crops are derivatives of the hero scene. */
export const SERVICES_GENERATED_CREDITS = [
  generatedCredit("services-hero", SERVICES_HERO.alt),
  generatedCredit("services-hourly", GENERATED_SERVICE_IMAGES.hourly.alt),
  generatedCredit("services-private", GENERATED_SERVICE_IMAGES.private.alt),
  generatedCredit("services-business", GENERATED_SERVICE_IMAGES.business.alt),
  generatedCredit("services-long-distance", GENERATED_SERVICE_IMAGES.longDistance.alt),
  generatedCredit("services-nightlife", GENERATED_SERVICE_IMAGES.nightlife.alt),
  generatedCredit("services-wedding", GENERATED_SERVICE_IMAGES.wedding.alt),
  generatedCredit("services-casino", GENERATED_SERVICE_IMAGES.casino.alt),
  generatedCredit("services-birthday", GENERATED_SERVICE_IMAGES.birthday.alt),
];
