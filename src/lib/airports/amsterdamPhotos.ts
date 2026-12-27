const photos = [
  [
    "centre",
    "Amsterdam city centre",
    "calflier001",
    "by-sa/2.0",
    "AMSTERDAM_HOLLAND_APRIL_2013_%288711705082%29.jpg",
  ],
  ["rotterdam", "Rotterdam Cube Houses", "P. Hughes", "by-sa/4.0", "Rotterdam_-_Cube_houses.jpg"],
  ["hague", "Den Haag skyline", "Zairon", "by-sa/4.0", "Den_Haag_Skyline_1.jpg"],
  [
    "utrecht",
    "Oudegracht and Dom Tower",
    "Jan dijkstra",
    "by-sa/4.0",
    "De_Hamburgerbrug_met_de_Oudegracht_en_de_Domtoren_in_de_Stad_Utrecht.jpg",
  ],
  ["haarlem", "Haarlem city hall", "Jane023", "by-sa/3.0", "Haarlem_city_hall.JPG"],
  [
    "eindhoven",
    "Lichttoren Eindhoven",
    "Rosemoon",
    "by-sa/3.0",
    "Lichttoren_Eindhoven_1_-_Cropped.jpg",
  ],
  ["canal", "Amsterdam Canal Tour", "Peter K Burian", "by-sa/4.0", "Amsterdam_Canal_Tour.jpg"],
  [
    "airport",
    "Schiphol at dawn",
    "Adenosine Triphosphate",
    "by-sa/4.0",
    "Schiphol_airport_at_dawn.jpg",
  ],
] as const;

export const amsterdamCredits = [
  ...photos.map(([id, title, credit, licence, file]) => ({
    id: "amsterdam-ams-" + id,
    title,
    credit,
    license: "CC " + licence.toUpperCase().replace("/", " "),
    licenseUrl: "https://creativecommons.org/licenses/" + licence + "/",
    source: "https://commons.wikimedia.org/wiki/File:" + file,
    changes: "Resized, cropped and converted to WebP. Adaptations retain the stated licence.",
  })),
  ...(
    [
      ["executive", "Chauffeur and Mercedes S-Class at a glass terminal at dusk"],
      ["hotel", "Hotel guest and chauffeur at an Amsterdam canal house"],
      ["welcome", "Chauffeur greeting travellers in arrivals"],
      ["departure", "Chauffeur unloading luggage at departures"],
    ] as const
  ).map(([id, title]) => ({
    id: "amsterdam-ams-" + id,
    title,
    credit: "AI illustration created with OpenAI for Europe Airport Taxi",
    changes: "Resized and converted to WebP",
    license: "Illustrative scene. No actual Schiphol or hotel operations are depicted.",
    source: "https://europeairporttaxi.com/airports/amsterdam-schiphol-airport-transfer/",
    sourceLabel: "Amsterdam airport illustration context",
  })),
];
