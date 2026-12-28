import { comparison } from "./content";
import styles from "./Night.module.css";
const types = [
  "Standard private taxi",
  "Luxury sedan",
  "Premium minivan",
  "Private minibus",
  "Hourly chauffeur hire",
];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Which Party Taxi Option Is Right for Your Group?</h2>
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
        including any connections and extra stops. For an evening with several stops, consider{" "}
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
    "What is a night party taxi service?",
    "A night party taxi service is private transport for an evening out. You agree the pickup, venues, passengers and any return journey in advance, including the date for travel after midnight.",
  ],
  [
    "How much does a private party taxi cost?",
    "The price depends on the route, date, vehicle and planned stops. Ask for a written quote covering both directions, any waiting and the cost of adding a hotel drop-off.",
  ],
  [
    "Can I arrange a taxi to a nightclub?",
    "Yes, you can request a nightclub drop-off and a separate return. Give the club’s full address and confirm a collection point vehicles can reach when the venue is busy.",
  ],
  [
    "Can I arrange transportation for concerts and festivals?",
    "You can request both journeys. Share the event location, entry gate and expected finish. Check the organiser’s current pickup instructions before agreeing a collection time.",
  ],
  [
    "Can I request a minivan for a group night out?",
    "Yes. A Premium MPV such as a Mercedes V-Class is an option for up to seven passengers. Check the seating layout and luggage space for your particular group before booking.",
  ],
  [
    "Can I arrange a minibus for a larger party?",
    "For party minibus hire, ask about the Premium Minibus category for eight to sixteen passengers. Confirm the luggage layout and access at the venue. Larger groups may need separate vehicles.",
  ],
  [
    "Can I arrange transportation between multiple venues?",
    "Yes, list the stops in order with a time for each departure. Compare separate transfers with hourly hire if you need a car between dinner, a concert and a club.",
  ],
  [
    "Can I request a return taxi after midnight?",
    "Yes, subject to confirmation. For a Friday night out ending at 02:00, enter Saturday as the return date. Ask the provider to confirm the pickup time and location before the event.",
  ],
  [
    "Can I arrange a private chauffeur for the entire evening?",
    "Ask about a private evening chauffeur for the hours you need. Confirm which stops, waiting periods and distances the quote covers and how additional time would be charged.",
  ],
  [
    "Can I arrange hotel pickups and drop-offs?",
    "Yes. Provide each hotel name and street address, the number of passengers at each stop and any different entrances needed for the return trip.",
  ],
  [
    "How far in advance should I arrange party transportation?",
    "Start as soon as you know the date, venues and approximate numbers. For a major event or a larger group, ask when you need to finalise the passenger list and return arrangements.",
  ],
  [
    "Does the night party taxi planner confirm my booking?",
    "No. The planner only displays your journey details. It does not send an enquiry, check vehicle availability, take payment or reserve a taxi. Arrange confirmation separately with the provider.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Night Party Taxis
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
