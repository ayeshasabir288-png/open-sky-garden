import { comparison } from "./content";
import styles from "./Business.module.css";
const types = [
  "Business chauffeur service",
  "Hourly chauffeur hire",
  "Standard airport transfer",
  "City-to-city transfer",
];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Executive Chauffeur Service or a Standard Transfer?</h2>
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
        Compare{" "}
        <a className={styles["link"]} href="/services/hourly-chauffeur/">
          hourly hire
        </a>
        ,{" "}
        <a className={styles["link"]} href="/airports/">
          airport transfers
        </a>{" "}
        and{" "}
        <a className={styles["link"]} href="/services/city-to-city-transfers/">
          city-to-city transfers
        </a>
        . Confirm availability, charges and conditions for your itinerary.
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
    "What is a business chauffeur service?",
    "It is pre-arranged private transport for work journeys. A company or traveller agrees on a driver and vehicle for appointments, guest pickups or events.",
  ],
  [
    "How much does an executive chauffeur service cost?",
    "The quote depends on the route, timing, number of stops and vehicle. Ask for a total that identifies waiting, parking, tolls and any extra time separately.",
  ],
  [
    "Can I arrange airport transfers for corporate guests?",
    "Yes, you can request a transfer on a guest’s behalf. Provide the flight details and destination, then confirm how the passenger will recognise the driver.",
  ],
  [
    "Can I hire a chauffeur for multiple business meetings?",
    "You can request multiple visits. Give the address, arrival deadline and likely departure time for each meeting so the provider can assess the schedule.",
  ],
  [
    "Can I arrange transportation for corporate roadshows?",
    "You can submit a roadshow itinerary directly to the provider. Include time for registration, a lunch break and any stop that can move if the day runs late.",
  ],
  [
    "Can you accommodate conference delegates and business groups?",
    "Group transport depends on passenger numbers, bags and vehicle availability. Ask whether one larger vehicle or several pickups would fit the delegates’ arrival times.",
  ],
  [
    "Which vehicles are suitable for executive travel?",
    "An Executive Sedan can suit a solo traveller or two colleagues. Consider Luxury VIP for a guest with a premium car preference and an MPV for a small team with bags.",
  ],
  [
    "Can I arrange business transportation between European cities?",
    "You can request an intercity transfer. Check both addresses, preferred breaks and any border crossing with the provider before committing to the onward meeting.",
  ],
  [
    "Can I request a chauffeur for a full business day?",
    "Yes. State the first pickup and last drop-off, plus expected waiting at each appointment. Confirm the duration, breaks and cost before booking.",
  ],
  [
    "What happens if my meeting schedule changes?",
    "Contact the provider as soon as the timing changes. Check whether the revised pickup is possible and agree on any extra cost before changing the plan.",
  ],
  [
    "Can companies request corporate billing arrangements?",
    "You can ask about payment and invoice requirements in advance. Confirm the accepted method and billing details directly. The planner does not set up a corporate account.",
  ],
  [
    "Does the journey planner confirm my booking?",
    "No. The preview stays on this page. It does not send an enquiry, check availability, take payment or reserve a vehicle. Arrange the booking separately.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Business Chauffeur Services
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
