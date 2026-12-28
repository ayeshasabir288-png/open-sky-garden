import { comparison } from "./content";
import styles from "./Family.module.css";
const types = [
  "Private minivan",
  "Private minibus",
  "Multiple standard taxis",
  "Public transportation",
];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Minivan, Minibus or Separate Taxis?</h2>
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
                  <span aria-hidden className="mb-1 block font-semibold text-primary md:hidden">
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
    "What are private family and group transfers?",
    "These are journeys arranged for your own party. You agree on the pickup, destination and vehicle requirements together, without sharing the ride with unrelated passengers.",
  ],
  [
    "Which vehicle is suitable for a large family?",
    "Start with the Premium MPV for up to seven passengers. If you need more seats, compare the Premium Minibus. Check the layout against child seats and bags even when the headcount fits.",
  ],
  [
    "How much does a private group transfer cost?",
    "Ask for a quote for your dates, route, party size, vehicle and luggage. Check what the total includes, especially seat requests, extra stops and a return trip.",
  ],
  [
    "Can I request child seats or booster seats?",
    "Yes. Note the seat type in the preview, then tell the provider how many you need and each child’s age, height and weight. Confirm suitability, availability and any charge before booking.",
  ],
  [
    "Can I travel with a baby and pushchair?",
    "Include the baby in the passenger total and discuss an appropriate infant seat. Give the folded dimensions of the pushchair, including any separate carrycot, so storage can be checked.",
  ],
  [
    "How much luggage can a minivan accommodate?",
    "Our Premium MPV guide lists up to six suitcases. Bag sizes, seating and other equipment affect usable space. Confirm the fit of the whole load, especially if travelling with a pushchair.",
  ],
  [
    "Can I arrange transportation for a larger group?",
    "You can request a minibus airport transfer for a party of 8–16. For larger groups or a bulky load, ask about separate vehicles. The preview accepts up to 16 passengers.",
  ],
  [
    "Can I book a family airport transfer?",
    "You can request a transfer by providing the airport, flight details and destination. Confirm the terminal meeting point, child seats and luggage arrangements directly with the provider.",
  ],
  [
    "Can I arrange transfers to holiday resorts?",
    "You can request a resort pickup or drop-off. Include the full resort address and check whether the vehicle can reach your accommodation or needs to stop at reception.",
  ],
  [
    "Can I arrange long-distance group transportation?",
    "You can request travel between cities. Share the planned stops and any equipment, then check the route, breaks and charges before confirming.",
  ],
  [
    "Can I request a return journey?",
    "Yes. Select Add return journey and enter the return date and time. Tell the provider separately if the collection address, passengers or luggage will change.",
  ],
  [
    "Does the journey planner confirm my booking?",
    "No. It displays a preview on this page. It does not send enquiries, check availability, take payment or reserve a vehicle. Contact the provider separately to arrange travel.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Family and Group Transfers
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
