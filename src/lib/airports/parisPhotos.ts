const photos = [
  [
    "seine",
    "The Eiffel Tower and Seine from Tour Saint-Jacques",
    "Yann Caradec from Paris, France",
    "by-sa/2.0",
    "La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg",
  ],
  ["centre", "Notre-Dame de Paris", "P e z i", "by-sa/3.0", "Notre-Dame_de_Paris_2013-07-24.jpg"],
  [
    "disney",
    "Disneyland Park entrance, Paris",
    "flightlog",
    "by/2.0",
    "Disneyland_Park_05%2C_Paris_22_August_2013.jpg",
  ],
  ["defense", "La Défense skyline", "Vincevinss", "by/4.0", "La_D%C3%A9fense_Juin_2025.jpg"],
  [
    "versailles",
    "Palace of Versailles",
    "ToucanWings",
    "by-sa/3.0",
    "Versailles_Palace_%28FRA%29_%E2%80%93_Equestrian_Olympic_Venue.jpg",
  ],
  [
    "orly",
    "Aerial view of Orly Airport in 2007",
    "Muhammad ECTOR Prasetyo",
    "by/2.0",
    "Orly_airport_-_Paris%2C_August_26%2C_2007.jpg",
  ],
  [
    "nord",
    "Gare du Nord interior (cropped)",
    "DAVID ILIFF",
    "by-sa/3.0",
    "Gare_Du_Nord_Interior%2C_Paris%2C_France_-_Diliff_%28cropped%29.jpg",
  ],
] as const;
const destinationCredits = photos.map(([id, title, credit, licence, file]) => ({
  id: "paris-cdg-" + id,
  title,
  credit,
  license: "CC " + licence.toUpperCase().replace("/", " "),
  licenseUrl: "https://creativecommons.org/licenses/" + licence + "/",
  source: "https://commons.wikimedia.org/wiki/File:" + file,
  changes:
    "Resized and converted to WebP. Responsive cropping. Adaptations retain the stated licence.",
}));
// The closing skyline is already credited to Pierre Blaché in the CDG gallery.
const illustrations = [
  [
    "arrival",
    "Airport pickup under a terminal canopy",
    "AI illustration created with OpenAI",
    "Generated for the Paris page and resized to two WebP sizes",
  ],
  [
    "meet",
    "Chauffeur with a name board",
    "Existing Europe Airport Taxi illustration",
    "Reused from arrival-meet-and-greet.webp",
  ],
  [
    "departure",
    "Black sedan at an airport terminal at sunset",
    "Existing Europe Airport Taxi illustration",
    "Resized and converted from hero-slide-sedan-airport.jpg to WebP",
  ],
] as const;

export const parisCredits = [
  ...destinationCredits,
  ...illustrations.map(([id, title, credit, changes]) => ({
    id: "paris-cdg-" + id,
    title,
    credit,
    changes,
    license: "Illustrative scene, not a photograph of CDG operations",
    source: "https://europeairporttaxi.com/airports/paris-cdg-airport-transfer/",
    sourceLabel: "Paris airport illustration context",
  })),
];
