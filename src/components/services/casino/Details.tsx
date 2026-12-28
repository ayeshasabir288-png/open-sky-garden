import { comparison } from "./content";
import styles from "./Casino.module.css";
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
      <h2 className={styles["title"]}>Which Private Transfer Option Is Right for You?</h2>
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
    "What is a casino taxi service?",
    "A casino taxi service is a private passenger journey to or from a venue you choose. You agree the route, vehicle and pickup details with the transport provider. Venue admission is separate.",
  ],
  [
    "How much does a private casino transfer cost?",
    "The quote depends on distance, time, vehicle category and any stops or waiting. Request an itemised price for the outward and return journeys so you can compare the full cost.",
  ],
  [
    "Can I arrange a taxi from my hotel to a casino?",
    "Yes. For a hotel to casino taxi, give the hotel name, full address and preferred pickup time. Check with reception where private vehicles may stop and pass that detail to the provider.",
  ],
  [
    "Can I arrange airport-to-casino transportation?",
    "You can request a direct transfer from arrivals or include a hotel stop. Share the flight number, terminal and luggage details, then agree a meeting point and how to handle a flight change.",
  ],
  [
    "Can I request a luxury chauffeur vehicle?",
    "Yes, request the Luxury VIP category and explain any seating or access needs. A Mercedes S-Class is an example. Ask which vehicle is available for your date before confirming.",
  ],
  [
    "Can I arrange transportation for a group?",
    "Yes. Give the number joining at each address and name one contact for the group. If some passengers leave earlier, request a separate collection time for them.",
  ],
  [
    "Which vehicles are suitable for private group transfers?",
    "For casino minivan transfers, a Premium MPV seats up to seven passengers. For eight to sixteen, consider a Premium Minibus. Check luggage space and access at each entrance separately.",
  ],
  [
    "Can I request a return journey after midnight?",
    "Yes, subject to confirmation. If you travel out on Saturday and want to leave at 00:30, select Sunday for the return. Confirm the date, time and collection address in writing.",
  ],
  [
    "Can I include additional stops in my journey?",
    "Yes. List each address in order and estimate the time needed there. Ask for any effect on the fare and arrival time before agreeing the route.",
  ],
  [
    "Can I arrange hourly chauffeur transportation?",
    "You can ask for hourly hire if you need a chauffeur across several stops. Confirm the start and finish times, included travel, waiting arrangements and any additional charges.",
  ],
  [
    "How far in advance should I arrange my transportation?",
    "Request a quote once your dates and addresses are known. Allow time to check vehicle availability, especially for larger groups, multiple pickups or a return on the next day.",
  ],
  [
    "Does the casino taxi planner confirm my booking?",
    "No. The planner shows a preview on this page. It does not send enquiries, take payment, check availability or confirm reservations. Contact the provider separately to arrange your transfer.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Casino Taxi Transfers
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
