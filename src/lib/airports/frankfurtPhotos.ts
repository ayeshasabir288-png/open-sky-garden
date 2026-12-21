import fraHeroPanorama from "@/assets/frankfurt/fra-hero-terminal.jpg";
import fraTaxiMunich from "@/assets/frankfurt/fra-taxi-munich.jpg";
import fraBusAirliner from "@/assets/frankfurt/fra-bus-airliner.jpg";
import type { LicensedPhoto } from "./premium";

export const heroPanoramaPhoto: LicensedPhoto = {
  src: fraHeroPanorama,
  alt: "Elevated view of Frankfurt Airport Terminal 1, runways and aircraft aprons",
  credit: "Arne Müseler / arne-mueseler.com",
  license: "CC BY-SA 3.0",
  source: "https://commons.wikimedia.org/wiki/File:Germany_frankfurt_airport_terminal-1.JPG",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.de",
  changes: "Resized from the original",
  creditLine: "Photo/Map: Arne Müseler / arne-mueseler.com / CC-BY-SA-3.0",
  homepageUrl: "https://arne-mueseler.com",
};

export const taxiIllustrationPhoto: LicensedPhoto = {
  src: fraTaxiMunich,
  alt: "Mercedes taxis waiting at a rank outside Munich Airport Terminal 1",
  credit: "Bene16",
  license: "CC BY-SA 3.0",
  source: "https://commons.wikimedia.org/wiki/File:Almost_Mercedes-Taxis_at_Raetia-Secunda12.jpg",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  changes: "Resized from the original",
};

export const busIllustrationPhoto: LicensedPhoto = {
  src: fraBusAirliner,
  alt: "Airliner coach used for the Darmstadt to Frankfurt Airport service",
  credit: "Erkaha",
  license: "CC BY-SA 4.0",
  source: "https://commons.wikimedia.org/wiki/File:Airliner-Bus-Darmstadt.jpg",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  changes: "Resized from the original",
};

export const FRANKFURT_CREDIT_PHOTOS = [
  heroPanoramaPhoto,
  taxiIllustrationPhoto,
  busIllustrationPhoto,
];
