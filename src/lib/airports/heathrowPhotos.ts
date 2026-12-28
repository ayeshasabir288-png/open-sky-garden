const photos = [
  [
    "centre",
    "Trafalgar Square",
    "The wub",
    "by-sa/4.0",
    "Trafalgar_Square_panorama_2026-04-25.jpg",
  ],
  [
    "windsor",
    "Windsor Castle from the Long Walk",
    "Andrew Smith / Geograph",
    "by-sa/2.0",
    "WindsorCastle_LongWalk.jpg",
  ],
  [
    "oxford",
    "Radcliffe Camera, Oxford",
    "Photograph by Mike Peel (www.mikepeel.net)",
    "by-sa/4.0",
    "Radcliffe_Camera%2C_Oxford.jpg",
  ],
  [
    "gatwick",
    "Gatwick North Terminal entrance",
    "Sunil060902",
    "by-sa/4.0",
    "Gatwick_Airport_North_Terminal_entrance.jpg",
  ],
  [
    "port",
    "Sky Princess at the Port of Southampton",
    "BWard 1997",
    "by/4.0",
    "Sky_Princess_IMO_9802396_-_Port_of_Southampton_17-5-2025.jpg",
  ],
  [
    "wharf",
    "Canary Wharf from the Museum of London Docklands",
    "Robert von Oliva (naruciakk)",
    "CC0",
    "Canary_Wharf_main_area_as_seen_from_the_Museum_of_London_Docklands.jpg",
  ],
  [
    "westminster",
    "Westminster Bridge and Big Ben in London",
    "William Warby",
    "by/2.0",
    "Westminster_Bridge_and_Big_Ben_in_London.jpg",
  ],
  ["airport", "Heathrow Terminal 5 interior", "KTo288", "by-sa/3.0", "T5_Interior_2.jpg"],
] as const;

export const heathrowCredits = [
  ...photos.map(([id, title, credit, licence, file]) => ({
    id: "heathrow-lhr-" + id,
    title,
    credit,
    license: licence === "CC0" ? "CC0 1.0" : "CC " + licence.toUpperCase().replace("/", " "),
    licenseUrl:
      licence === "CC0"
        ? "https://creativecommons.org/publicdomain/zero/1.0/"
        : "https://creativecommons.org/licenses/" + licence + "/",
    source: "https://commons.wikimedia.org/wiki/File:" + file,
    changes: "Resized, cropped and converted to WebP. Adaptations retain the stated licence.",
  })),
  ...(
    [
      ["transfer", "Morning airport pickup with a Mercedes S-Class"],
      ["hotel", "Chauffeur opening a car door at a London hotel"],
      ["welcome", "Chauffeur greeting travellers in arrivals"],
      ["departure", "Chauffeur unloading luggage at departures"],
    ] as const
  ).map(([id, title]) => ({
    id: "heathrow-lhr-" + id,
    title,
    credit: "AI illustration created with OpenAI for Europe Airport Taxi",
    changes: "Cropped, resized and converted to WebP",
    license: "Illustrative scene. No actual Heathrow or hotel operations are depicted.",
    source: "https://europeairporttaxi.com/airports/london-heathrow-airport-transfer/",
    sourceLabel: "Heathrow airport illustration context",
  })),
];
