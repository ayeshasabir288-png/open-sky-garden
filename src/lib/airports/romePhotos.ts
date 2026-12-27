const photos = [
  ["centre", "Rome skyline", "Nicholas Hartmann", "by-sa/4.0", "Rome_skyline_panorama.jpg"],
  [
    "vatican",
    "St Peter’s Square, Vatican City",
    "DAVID ILIFF",
    "by-sa/2.5",
    "St_Peter%27s_Square%2C_Vatican_City_-_April_2007.jpg",
  ],
  ["port", "Civitavecchia harbour", "Nicholas Gemini", "by-sa/3.0", "Civitavecchia_harbour_02.JPG"],
  [
    "tivoli",
    "Villa d’Este gardens, Tivoli",
    "Karelj",
    "by-sa/3.0",
    "Villa_Deste_park_Rometta_2011_2.jpg",
  ],
  [
    "naples",
    "Bay of Naples and Castel Nuovo",
    "Richard Nevell",
    "by-sa/4.0",
    "Napoli_-_Maschio_Angioino_-_202209302342_3.jpg",
  ],
  [
    "florence",
    "Florence from Piazzale Michelangelo",
    "Giorgio Galeotti",
    "by/4.0",
    "Firenze_-_Piazzale_Michelangelo%2C_Firenze%2C_Italy_-_April_6%2C_2015_02.jpg",
  ],
  ["sunset", "Colosseum at sunset", "Gilbert Bochenek", "by/3.0", "Colosseum_at_sunset-Rome.JPG"],
  [
    "airport",
    "Fiumicino Airport terminal area",
    "Darafsh",
    "by-sa/3.0",
    "Leonardo_da_Vinci%E2%80%93Fiumicino_Airport_(04).jpg",
  ],
] as const;

export const romeCredits = [
  ...photos.map(([id, title, credit, licence, file]) => ({
    id: "rome-fco-" + id,
    title,
    credit,
    license: "CC " + licence.toUpperCase().replace("/", " "),
    licenseUrl: "https://creativecommons.org/licenses/" + licence + "/",
    source: "https://commons.wikimedia.org/wiki/File:" + file,
    changes: "Resized, cropped and converted to WebP. Adaptations retain the stated licence.",
  })),
  ...(
    [
      ["transfer", "Golden-hour airport pickup with a Mercedes S-Class"],
      ["hotel", "Chauffeur opening a car door at a Rome hotel"],
      ["welcome", "Chauffeur greeting travellers in arrivals"],
      ["departure", "Chauffeur unloading luggage at departures"],
    ] as const
  ).map(([id, title]) => ({
    id: "rome-fco-" + id,
    title,
    credit: "AI illustration created with OpenAI for Europe Airport Taxi",
    changes: "Resized and converted to WebP",
    license: "Illustrative scene. No actual Fiumicino or hotel operations are depicted.",
    source: "https://europeairporttaxi.com/airports/rome-fiumicino-airport-transfer/",
    sourceLabel: "Rome airport illustration context",
  })),
];
