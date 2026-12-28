import { comparison } from "./content";
import styles from "./Private.module.css";
const types = ["Private chauffeur service", "Standard taxi", "Public transportation"];
export function Comparison() {
  return (
    <section className={styles["wrap"]}>
      <h2 className={styles["title"]}>Private Chauffeur Service or a Standard Taxi?</h2>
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
        Options vary by city and operator. Check local fares, accessibility and conditions for your
        route.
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
    "What is a private chauffeur service?",
    "It is a pre-arranged journey with a driver and a vehicle reserved for your party. You agree on the pickup point, destination and passenger requirements before travelling.",
  ],
  [
    "What is the difference between a chauffeur and a standard taxi?",
    "A chauffeur journey is usually planned in advance around a particular passenger or group. A taxi may suit an immediate trip from a rank. Many taxi operators also accept advance bookings.",
  ],
  [
    "How much does a private chauffeur service cost?",
    "Ask for a quote based on the route, date, time, vehicle and stops. Check whether the total covers parking, tolls, waiting and any return journey before you agree.",
  ],
  [
    "Can I arrange a private chauffeur for airport transfers?",
    "You can request a pickup or departure transfer. Provide the flight number, terminal if known, hotel address and luggage details, then confirm where you will meet.",
  ],
  [
    "Can I hire a chauffeur for business meetings?",
    "Yes, you can request a journey for yourself or a visiting colleague. Include the visitor entrance, meeting time and any onward travel when asking about executive transportation.",
  ],
  [
    "Can I arrange private chauffeur transportation between European cities?",
    "You can request a city-to-city journey. Confirm that the route is served, including any international crossing, and agree on breaks and charges before booking.",
  ],
  [
    "Can I request a specific vehicle?",
    "You can state a preference for a category or model. The examples in the fleet are illustrative. Ask for written confirmation if a particular feature or vehicle is essential.",
  ],
  [
    "Can I arrange a chauffeur for a special occasion?",
    "You can request transport for a wedding, anniversary or private event. Share the venue’s access instructions, guest numbers and preferred arrival order.",
  ],
  [
    "Can I request multiple stops during my journey?",
    "Yes. List the addresses in order and estimate the time at each stop. Ask whether a transfer with stops or an hourly arrangement would better suit your plans.",
  ],
  [
    "Can families and groups use a private chauffeur service?",
    "Families and groups can request a larger vehicle. Include every passenger, the ages of children who need seats, luggage sizes and any pushchairs. Confirm the seating arrangement in advance.",
  ],
  [
    "How far in advance should I arrange my chauffeur?",
    "Ask as soon as your dates are known, particularly for events, larger groups or specific vehicle requests. Lead times depend on the location and your requirements.",
  ],
  [
    "Does the journey planner confirm my booking?",
    "No. It creates a preview on this page. It does not check availability, send an enquiry, collect payment or reserve a vehicle. Contact the provider separately for confirmation.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Private Chauffeur Services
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
