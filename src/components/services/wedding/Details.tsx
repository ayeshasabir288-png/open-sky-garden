import { comparison } from "./content";
import styles from "./Wedding.module.css";
const types = [
  "Standard wedding taxi",
  "Luxury wedding sedan",
  "Premium wedding minivan",
  "Private wedding minibus",
  "Hourly chauffeur hire",
];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Which Wedding Taxi Option Is Right for You?</h2>
      <table className={styles["table"]}>
        <thead>
          <tr>
            {["Compare", ...types].map((t) => (
              <th key={t} scope="col">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map(([name, ...values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((v, i) => (
                <td key={v}>
                  <span aria-hidden className="mb-1 block font-semibold text-primary lg:hidden">
                    {types[i]}
                  </span>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-center text-muted-foreground">
        Capacity figures refer to our fleet categories. Compare the full cost for your party,
        including any connections and extra stops. For a day with several visits, consider{" "}
        <a className={styles["link"]} href="/services/hourly-chauffeur/">
          hourly chauffeur hire
        </a>
        .
      </p>
    </section>
  );
}

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
const questions: [string, string][] = [
  [
    "What is a wedding taxi service?",
    "It is private transport arranged around your wedding day. You agree who travels in each car, where to meet and when to arrive at the ceremony, reception or hotel.",
  ],
  [
    "How much does a wedding taxi cost?",
    "Ask for a quote based on your date, route, vehicle choices and waiting time. For wedding taxi hire involving several cars, ask for each journey and any parking or late collection charges to be listed separately.",
  ],
  [
    "Can I arrange a luxury wedding car for the bride and groom?",
    "Yes, you can request a luxury sedan for the couple. Mention the space needed for a full skirt, train or bouquet and confirm the model and pickup details before booking.",
  ],
  [
    "Can I arrange taxis for wedding guests?",
    "You can request individual cars or group transfers. List the hotels, guests per departure and return times so the provider can check how many vehicles are needed.",
  ],
  [
    "Which vehicles are suitable for wedding transportation?",
    "A sedan suits a couple or small party. Consider a Premium MPV for up to seven people or a Premium Minibus for eight to sixteen. Check space for clothing, equipment and bags separately.",
  ],
  [
    "Can I request decorations for my wedding car?",
    "Yes. Describe the flowers, ribbons or other details you have in mind. Ask whether they are permitted, how they could be attached and whether there is a charge before ordering anything.",
  ],
  [
    "Can I arrange transfers between ceremony and reception venues?",
    "Yes, you can request a direct journey or a route with agreed stops. Include the ceremony finish time, where the car can wait and when the reception team expects you.",
  ],
  [
    "Can I arrange taxi transportation for a destination wedding?",
    "Send the town, venue addresses and travel dates for a local availability check. Include any hotel changes or journeys that cross a border when asking for a quote.",
  ],
  [
    "Can I arrange airport transfers for wedding guests?",
    "You can request wedding airport transfers by flight or group. Include the terminal, luggage count and hotel address. Confirm where guests should meet and how flight changes will be handled.",
  ],
  [
    "Can I arrange a wedding chauffeur for the entire day?",
    "Ask about an hourly wedding chauffeur service for your itinerary. Agree start and finish times, stops, waiting arrangements and the cost of any additional time in writing.",
  ],
  [
    "How far in advance should I arrange a wedding taxi?",
    "Start once your date and venues are set, especially if you need several vehicles. Ask when passenger numbers and timings must be finalised for your particular booking.",
  ],
  [
    "Does the wedding taxi planner confirm my booking?",
    "No. Your preview stays on this page. It does not send an enquiry, check availability, take payment or reserve a car. Contact the provider separately for a quote and confirmation.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Wedding Taxis
      </h2>
      <Accordion type="single" collapsible className="[&_[role=region][data-state=closed]]:hidden">
        {questions.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="py-5 text-left text-base font-semibold sm:text-lg">
              {q}
            </AccordionTrigger>
            <AccordionContent forceMount className="text-base leading-7 text-muted-foreground">
              {a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
