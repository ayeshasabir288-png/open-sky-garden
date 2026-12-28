import { heathrowCredits } from "./airports/heathrowPhotos";
import { romeCredits } from "./airports/romePhotos";
import { barcelonaCredits } from "./airports/barcelonaPhotos";
import { amsterdamCredits } from "./airports/amsterdamPhotos";
import { parisCredits } from "./airports/parisPhotos";
import { PHOTOS, type Photo } from "@/components/home/photos";
import { DESTINATION_PHOTOS } from "@/lib/airports/destinations";
import { FRANKFURT_CREDIT_PHOTOS } from "@/lib/airports/frankfurtPhotos";
import { GALLERY } from "@/lib/airports/gallery";
import type { LicensedPhoto } from "@/lib/airports/premium";
import { getPremiumContent } from "@/lib/airports/premiumContent";
import { FLEET_VEHICLES } from "@/components/home/FleetCarousel";
import { SERVICES_GENERATED_CREDITS } from "@/lib/servicesPhotos";

export type PhotoCreditEntry = {
  id: string;
  title: string;
  credit: string;
  license: string;
  source: string;
  licenseUrl?: string;
  changes: string;
  creditLine?: string;
  homepageUrl?: string;
  sourceLabel?: string;
};

export type PhotoCreditGroup = {
  id: string;
  title: string;
  entries: PhotoCreditEntry[];
};

const LICENSE_URLS: Record<string, string> = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 2.5": "https://creativecommons.org/licenses/by/2.5/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 3.0 DE": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

function attribution(photo: Photo | LicensedPhoto, id: string): PhotoCreditEntry {
  const licenseUrl = "licenseUrl" in photo ? photo.licenseUrl : LICENSE_URLS[photo.license];
  const changes =
    "changes" in photo
      ? photo.changes
      : "Converted to WebP for web display from the Wikimedia Commons original";
  const creditLine = "creditLine" in photo ? photo.creditLine : undefined;
  const homepageUrl = "homepageUrl" in photo ? photo.homepageUrl : undefined;

  return {
    id,
    title: photo.alt,
    credit: photo.credit,
    license: photo.license,
    source: photo.source,
    changes,
    ...(licenseUrl ? { licenseUrl } : {}),
    ...(creditLine ? { creditLine } : {}),
    ...(homepageUrl ? { homepageUrl } : {}),
  };
}

function group(id: string, title: string, photos: (Photo | LicensedPhoto)[]): PhotoCreditGroup {
  const unique = new Map<string, Photo | LicensedPhoto>();
  for (const photo of photos) {
    const key = `${photo.source}|${photo.credit}|${photo.license}`;
    if (!unique.has(key)) unique.set(key, photo);
  }
  return {
    id,
    title,
    entries: [...unique.values()].map((photo, index) => attribution(photo, `${id}-${index + 1}`)),
  };
}

function premiumPhotos(code: string): LicensedPhoto[] {
  const content = getPremiumContent(code);
  return [
    content.heroPhoto,
    content.insetPhoto,
    content.terminalPhoto,
    content.railPhoto,
    ...(content.pickupPhoto.photo ? [content.pickupPhoto.photo] : []),
    ...content.transportCards.flatMap((card) => (card.photo ? [card.photo] : [])),
    ...Object.values(content.destinationPhotos),
    ...content.galleryPhotos.map((item) => item.photo),
  ];
}

const premiumGroups = [
  ["amsterdam", "Amsterdam Schiphol Airport guide", "AMS"],
  ["paris", "Paris Charles de Gaulle Airport guide", "CDG"],
  ["barcelona", "Barcelona–El Prat Airport guide", "BCN"],
  ["rome", "Rome Fiumicino Airport guide", "FCO"],
  ["heathrow", "London Heathrow Airport guide", "LHR"],
] as const;

const chauffeurPhotos = [
  ...parisCredits,
  ...amsterdamCredits,
  ...barcelonaCredits,
  ...romeCredits,
  ...heathrowCredits,
].filter(({ id }) =>
  [
    "paris-cdg-seine",
    "amsterdam-ams-canal",
    "barcelona-bcn-centre",
    "rome-fco-centre",
    "heathrow-lhr-centre",
    "heathrow-lhr-westminster",
  ].includes(id),
);

const chauffeurFleet = {
  title: "Five chauffeur vehicle categories",
  credit: "AI-generated fleet illustrations",
  source: "https://europeairporttaxi.com/photo-credits/#fleet-illustrations-title",
  sourceLabel: "Individual fleet illustration credits",
  license: "Illustrative examples only. Actual vehicles are subject to confirmation.",
  changes: "Reused without modification.",
};
const hourlyCredits: PhotoCreditGroup = {
  id: "hourly-chauffeur",
  title: "Hourly Chauffeur Service",
  entries: [
    {
      id: "hourly-scenes",
      title:
        "Hotel entrance, itinerary planning, shopping, sightseeing, corporate events and family travel",
      credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
      source: "https://europeairporttaxi.com/services/hourly-chauffeur/",
      sourceLabel: "Hourly Chauffeur Service illustrations",
      license:
        "Illustrative scenes only. They do not depict actual staff, passengers or guaranteed vehicles.",
      changes: "Cropped, resized and converted to responsive WebP images.",
    },
    {
      id: "hourly-services",
      title: "Business meetings and weddings",
      credit: "Lovable AI illustrations for Europe Airport Taxi",
      source: "https://europeairporttaxi.com/services/",
      sourceLabel: "Original Services directory illustrations",
      license:
        "Illustrative scenes only. They do not depict actual staff, passengers or guaranteed vehicles.",
      changes:
        "Cropped and resized from the original Services illustrations for responsive WebP display.",
    },
    { ...chauffeurFleet, id: "hourly-fleet" },
    attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "hourly-frankfurt"),
    ...chauffeurPhotos.map((entry) => ({ ...entry, id: "hourly-" + entry.id })),
  ],
};

export const PHOTO_CREDIT_GROUPS: PhotoCreditGroup[] = [
  {
    id: "fleet-illustrations",
    title: "Approved fleet vehicle illustrations",
    entries: FLEET_VEHICLES.map((vehicle, index) => ({
      id: `fleet-${index + 1}`,
      title: vehicle.alt,
      credit: "AI-generated illustration",
      license: "Approved illustrative example; not a photograph of the actual fleet",
      source: "https://europeairporttaxi.com/fleet/",
      sourceLabel: "Fleet illustration context",
      changes: "Existing approved transparent WebP illustration, reused without modification",
    })),
  },
  group("homepage-and-directories", "Homepage and directory photographs", Object.values(PHOTOS)),
  group("frankfurt", "Frankfurt Airport guide", [
    ...FRANKFURT_CREDIT_PHOTOS,
    ...Object.values(DESTINATION_PHOTOS["FRA"] ?? {}),
  ]),
  group("airport-galleries", "Airport guide gallery photographs", Object.values(GALLERY).flat()),
  {
    id: "lhr-destinations",
    title: "Heathrow airport journeys and destinations",
    entries: heathrowCredits,
  },
  { id: "fco-destinations", title: "Rome airport journeys and destinations", entries: romeCredits },
  {
    id: "bcn-destinations",
    title: "Barcelona airport journeys and destinations",
    entries: barcelonaCredits,
  },
  {
    id: "ams-destinations",
    title: "Amsterdam airport journeys and destinations",
    entries: amsterdamCredits,
  },
  {
    id: "paris-destinations",
    title: "Paris airport journeys and destinations",
    entries: parisCredits,
  },
  ...premiumGroups.map(([id, title, code]) => group(id, title, premiumPhotos(code))),
  {
    id: "services-illustrations",
    title: "Services page generated illustrations",
    entries: SERVICES_GENERATED_CREDITS,
  },
  hourlyCredits,
  {
    id: "private-chauffeur",
    title: "Private Chauffeur Service",
    entries: [
      {
        id: "private-journey-scenes",
        title: "Hotel arrival, chauffeur welcome, passenger cabin and evening at the opera house",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/private-chauffeur/",
        sourceLabel: "Private Chauffeur Service illustrations",
        license:
          "Illustrative scenes only. No actual customers, staff, hotel partnerships or vehicle interiors are represented.",
        changes: "Composed for this page, cropped and resized into responsive WebP files.",
      },
      {
        id: "private-occasion-scenes",
        title:
          "Airport meeting, executive guests, city journeys, hourly hire, alpine road and wedding",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/private-chauffeur/",
        sourceLabel: "Private chauffeur service cards",
        license:
          "Illustrative scenes only. These images do not establish service coverage or vehicle availability.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "private-fleet" },
      attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "private-frankfurt"),
      ...chauffeurPhotos.map((entry) => ({ ...entry, id: "private-" + entry.id })),
    ],
  },
  {
    id: "business-executive-transfers",
    title: "Business Chauffeur Service",
    entries: [
      {
        id: "business-journey-scenes",
        title:
          "Headquarters arrival, chauffeur welcome, executive passenger cabin and evening office transfer",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/business-executive-transfers/",
        sourceLabel: "Business Chauffeur Service illustrations",
        license:
          "Illustrative scenes only. No actual customers, staff, corporate partnerships or vehicle interiors are represented.",
        changes: "Composed for this page, cropped and resized into responsive WebP files.",
      },
      {
        id: "business-occasion-scenes",
        title:
          "Airport pickup, office meeting, roadshow, conference, executive passenger and visiting delegation",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/business-executive-transfers/",
        sourceLabel: "Corporate transportation cards",
        license:
          "Illustrative scenes only. These images do not establish service coverage or vehicle availability.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "business-fleet" },
      attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "business-frankfurt"),
      ...chauffeurPhotos.map((entry) => ({ ...entry, id: "business-" + entry.id })),
    ],
  },
  {
    id: "family-group-transfers",
    title: "Family & Group Transfers",
    entries: [
      {
        id: "family-arrivals",
        title: "Resort pickup, chauffeur welcome, folded pushchair and evening arrival",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/family-group-transfers/",
        sourceLabel: "Family transfer illustrations",
        license:
          "Illustrative scenes only. No actual passengers, staff or resort partnerships are depicted.",
        changes: "Cropped and resized for responsive WebP display.",
      },
      {
        id: "family-services",
        title: "Airport, holiday, hotel, minivan, minibus and Alpine road journeys",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/family-group-transfers/",
        sourceLabel: "Family and group service cards",
        license:
          "Illustrations only. Vehicle layouts and destinations do not establish availability.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "family-fleet" },
      attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "family-frankfurt"),
      ...chauffeurPhotos
        .filter((entry) => entry.id !== "heathrow-lhr-westminster")
        .map((entry) => ({ ...entry, id: "family-" + entry.id })),
    ],
  },
  {
    id: "wedding-taxi-service",
    title: "Wedding Taxi Service",
    entries: [
      {
        id: "wedding-arrivals",
        title: "Château hero, bridal welcome, wedding sedan, guest minivan and evening farewell",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/wedding-taxi-service/",
        sourceLabel: "Wedding transfer illustrations",
        license:
          "Illustrative scenes only. No actual passengers, staff or venue partnerships are depicted.",
        changes: "Cropped and resized for responsive WebP display.",
      },
      {
        id: "wedding-services",
        title:
          "Bridal car, groomsmen, guests, chapel departure, airport arrivals and reception departure",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/wedding-taxi-service/",
        sourceLabel: "Wedding service cards",
        license:
          "Illustrations only. Vehicle layouts and destinations do not establish availability.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "wedding-fleet" },
      attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "wedding-frankfurt"),
      ...chauffeurPhotos
        .filter((entry) => entry.id !== "heathrow-lhr-westminster")
        .map((entry) => ({ ...entry, id: "wedding-" + entry.id })),
    ],
  },
  {
    id: "night-party-taxi-service",
    title: "Night Party Taxi Service",
    entries: [
      {
        id: "night-arrivals",
        title: "Venue arrival, chauffeur welcome, evening sedan, group minibus and closing scene",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/night-party-taxi-service/",
        sourceLabel: "Evening transfer illustrations",
        license:
          "Illustrative scenes only. No actual staff, passengers or venue partnerships are depicted.",
        changes: "Cropped, resized and converted to responsive WebP.",
      },
      {
        id: "night-cards",
        title: "Nightclub, festival, dinner, private chauffeur, friends and return journey",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/night-party-taxi-service/",
        sourceLabel: "Nightlife service cards",
        license: "Illustrations only. Venues and vehicle examples do not establish availability.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "night-fleet" },
      {
        id: "night-frankfurt",
        title: "Frankfurt in the evening",
        credit: "Mathias Konrath on Unsplash",
        source: "https://unsplash.com/photos/city-of-lights-photography-JHb-UFfNOhI",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        changes: "Cropped to 5:3, resized to 840 × 504 and converted to WebP.",
      },
      {
        id: "night-paris",
        title: "Paris in the evening",
        credit: "Léonard Cotte on Unsplash",
        source: "https://unsplash.com/photos/pont-alexandre-iii-bridge-in-paris-R5scocnOOdM",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        changes: "Cropped to 5:3, resized to 840 × 504 and converted to WebP.",
      },
      {
        id: "night-amsterdam",
        title: "Amsterdam in the evening",
        credit: "Chris Weiher on Unsplash",
        source: "https://unsplash.com/photos/illuminated-bridge-over-a-canal-at-night-BpHvAzNh-kM",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        changes: "Cropped to 5:3, resized to 840 × 504 and converted to WebP.",
      },
      {
        id: "night-barcelona",
        title: "Barcelona in the evening",
        credit: "Javier Bosch on Unsplash",
        source:
          "https://unsplash.com/photos/a-view-of-a-city-at-night-from-a-high-point-of-view-C6oFJKusQPs",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        changes: "Cropped to 5:3, resized to 840 × 504 and converted to WebP.",
      },
      {
        id: "night-rome",
        title: "Rome in the evening",
        credit: "Peter Mizsak on Unsplash",
        source:
          "https://unsplash.com/photos/time-lapse-photography-of-dome-building-during-nighttime-kdlTfNzJBx0",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        changes: "Cropped to 5:3, resized to 840 × 504 and converted to WebP.",
      },
      {
        id: "night-london",
        title: "London in the evening",
        credit: "Giammarco Boscaro on Unsplash",
        source: "https://unsplash.com/photos/tower-bridge-and-river-thames-in-london-q140lHKzXZY",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
        changes: "Cropped to 5:3, resized to 840 × 504 and converted to WebP.",
      },
    ],
  },
  {
    id: "birthday-taxi-service",
    title: "Birthday Taxi Service",
    entries: [
      {
        id: "birthday-arrivals",
        title:
          "Birthday guests, chauffeur welcome, celebration sedan, family arrival and evening departure",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/birthday-taxi-service/",
        sourceLabel: "Private transfer illustrations",
        license:
          "Illustrative scenes only. No actual staff, passengers or venue partnerships are depicted.",
        changes: "Cropped, resized and converted to responsive WebP.",
      },
      {
        id: "birthday-cards",
        title:
          "Children’s party, adult birthday, milestone, group, chauffeur and return collection",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/birthday-taxi-service/",
        sourceLabel: "Passenger transport cards",
        license: "Illustrations only. Vehicles, decorations and venues are examples only.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "birthday-fleet" },
      attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "birthday-frankfurt"),
      ...chauffeurPhotos
        .filter((entry) => entry.id !== "heathrow-lhr-westminster")
        .map((entry) => ({ ...entry, id: "birthday-" + entry.id })),
    ],
  },
  {
    id: "casino-taxi-service",
    title: "Casino Taxi Service",
    entries: [
      {
        id: "casino-arrivals",
        title:
          "Chauffeur arrival, passenger welcome, hotel sedan, group minivan and evening departure",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/casino-taxi-service/",
        sourceLabel: "Private transfer illustrations",
        license:
          "Illustrative scenes only. No actual staff, passengers or venue partnerships are depicted.",
        changes: "Cropped, resized and converted to responsive WebP.",
      },
      {
        id: "casino-cards",
        title: "Riverside transfer, sedan interior, hotel, airport, boarding and return collection",
        credit: "AI illustrations created with OpenAI for Europe Airport Taxi",
        source: "https://europeairporttaxi.com/services/casino-taxi-service/",
        sourceLabel: "Passenger transport cards",
        license:
          "Illustrations only. Vehicle interiors and locations do not establish availability.",
        changes: "Individual scenes cropped, resized and converted to WebP.",
      },
      { ...chauffeurFleet, id: "casino-fleet" },
      attribution(DESTINATION_PHOTOS["FRA"]!["Frankfurt city centre"]!, "casino-frankfurt"),
      ...chauffeurPhotos
        .filter((entry) => entry.id !== "heathrow-lhr-westminster")
        .map((entry) => ({ ...entry, id: "casino-" + entry.id })),
    ],
  },
];
