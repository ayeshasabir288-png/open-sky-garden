const photos = [
  [
    "centre",
    "Plaça de Catalunya",
    "Rauenstein",
    "by-sa/3.0",
    "Barcelona-Pla%C3%A7a_de_Catalunya.jpg",
  ],
  ["sitges", "Sitges coastline", "Werner Lang (Wela49)", "by-sa/3.0", "Sitges_-_Ansicht_4.jpg"],
  ["brava", "Tossa de Mar, Costa Brava", "kallerna", "by-sa/4.0", "Tossa_de_Mar_Costa_Brava_1.jpg"],
  [
    "tarragona",
    "Roman circus of Tarraco",
    "Bernard Gagnon",
    "by-sa/3.0",
    "Roman_circus_of_Tarraco_01.jpg",
  ],
  [
    "girona",
    "Houses over the Onyar",
    "I, Escarlati",
    "by-sa/2.5",
    "Gerona%2C_casas_colgadas_sobre_el_O%C3%B1ar.jpg",
  ],
  ["salou", "Salou Fountain", "Andy C", "by/3.0", "Salou_Fountain.JPG"],
  [
    "skyline",
    "Evening light over Barcelona",
    "M McBey",
    "by/2.0",
    "Evening_light_over_Barcelona.jpg",
  ],
  [
    "airport",
    "Terminal 1 at El Prat",
    "Aitor Agirregabiria",
    "by-sa/2.0",
    "T1_Prat_Aitor_Agirregabiria.jpg",
  ],
] as const;

export const barcelonaCredits = [
  ...photos.map(([id, title, credit, licence, file]) => ({
    id: "barcelona-bcn-" + id,
    title,
    credit,
    license: "CC " + licence.toUpperCase().replace("/", " "),
    licenseUrl: "https://creativecommons.org/licenses/" + licence + "/",
    source: "https://commons.wikimedia.org/wiki/File:" + file,
    changes: "Resized, cropped and converted to WebP. Adaptations retain the stated licence.",
  })),
  ...(
    [
      ["transfer", "Daylight airport pickup with a Mercedes V-Class"],
      ["hotel", "Chauffeur opening a car door at a Barcelona hotel"],
      ["welcome", "Chauffeur greeting travellers in arrivals"],
      ["departure", "Chauffeur unloading luggage at departures"],
    ] as const
  ).map(([id, title]) => ({
    id: "barcelona-bcn-" + id,
    title,
    credit: "AI illustration created with OpenAI for Europe Airport Taxi",
    changes: "Resized and converted to WebP",
    license: "Illustrative scene. No actual El Prat or hotel operations are depicted.",
    source: "https://europeairporttaxi.com/airports/barcelona-airport-transfer/",
    sourceLabel: "Barcelona airport illustration context",
  })),
];
