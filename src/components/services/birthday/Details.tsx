import { comparison } from "./content";
import styles from "./Birthday.module.css";
const types = [
  "Standard birthday taxi",
  "Luxury birthday sedan",
  "Premium birthday minivan",
  "Private birthday minibus",
  "Hourly chauffeur hire",
];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Which Birthday Taxi Option Is Right for Your Celebration?</h2>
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
    "What is a birthday taxi service?",
    "It’s a private ride for the guest of honour, family or friends to a celebration or back home. You agree where to meet, who travels and which stops to include.",
  ],
  [
    "How much does a private birthday taxi cost?",
    "Your quote depends on the route, date, vehicle and waiting time. Ask for an itemised total including extra pickups, seat requests and any evening return charges.",
  ],
  [
    "Can I arrange transportation for a children's birthday party?",
    "Yes, you can request children’s birthday party transport. Include the adults travelling with each group and check seat arrangements for the journey home as well as the outward ride.",
  ],
  [
    "Can I request child seats or booster seats?",
    "Yes. Give the number and type needed, then discuss each child’s size with the provider. Confirm fit, availability and charges before booking.",
  ],
  [
    "Can I arrange a luxury car for a milestone birthday?",
    "Ask about luxury birthday car hire for your date. Mention whether easy entry, a quiet cabin or a particular model matters most so you can check the proposed car.",
  ],
  [
    "Can I arrange a minivan for a birthday group?",
    "A Premium MPV can take up to seven passengers. For a party with a bulky gift or several child seats, check the layout before deciding everyone will fit.",
  ],
  [
    "Can I request a minibus for a larger birthday celebration?",
    "Yes, request a Premium Minibus for eight to sixteen people. Tell the provider if the venue has a low arch, narrow driveway or a separate coach entrance.",
  ],
  [
    "Can I request birthday decorations for my vehicle?",
    "You can ask in advance. Describe what you have in mind and get permission, fitting arrangements and costs in writing. Decorations and other extras are not included by default.",
  ],
  [
    "Can I arrange transportation between multiple birthday venues?",
    "List every address in order with arrival and departure times. Compare separate transfers with hourly hire if you want the vehicle to wait between stops.",
  ],
  [
    "Can I arrange a birthday return taxi after midnight?",
    "Yes, subject to availability. For a Saturday dinner ending at 00:15, request Sunday collection. A Saturday pickup at 23:30 still belongs to Saturday even if you arrive home on Sunday.",
  ],
  [
    "How far in advance should I arrange birthday transportation?",
    "Start once you know your date and venue. Leave time to confirm a larger vehicle, child restraints or surprise pickup instructions before sharing the schedule.",
  ],
  [
    "Does the birthday taxi planner confirm my booking?",
    "No. The preview stays on this page. It does not send an enquiry, take payment, check availability or reserve a vehicle. Contact the provider separately to arrange travel.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Birthday Taxi Transfers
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
