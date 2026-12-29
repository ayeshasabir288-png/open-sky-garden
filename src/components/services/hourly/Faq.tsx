import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
const questions: [string, string][] = [
  [
    "What is an hourly taxi service?",
    "An hourly taxi service gives your party a private vehicle and driver for an agreed period. You plan the stops, the time you need at each one and where the hire should end.",
  ],
  [
    "How does taxi hire by the hour work?",
    "Start with your first pickup and work through to the final drop-off. Add travel time and time at each stop. Ask the provider to confirm when the clock starts and stops, including any waiting.",
  ],
  [
    "How much does an hourly taxi cost?",
    "The quote depends on where and when you travel, the vehicle, the route and the hours requested. Ask about minimum charges, distance limits, parking, tolls and the cost of extra time before comparing totals.",
  ],
  [
    "Can I hire a taxi for half a day?",
    "Yes, you can request a morning or afternoon. Give exact times for half-day taxi hire. A visit from 09:30 to 13:00, for example, needs a different quote from a single ride at 09:30.",
  ],
  [
    "Can I hire a taxi with a driver for a full day?",
    "You can request full-day taxi hire. List the first and last addresses, any long gaps and your preferred finish time. Check driver availability, breaks and any limits on the route.",
  ],
  [
    "Can I include multiple stops?",
    "Yes. List each address in order with the time you expect to leave. If the car cannot wait at the entrance, agree a nearby meeting point and how to contact the driver.",
  ],
  [
    "Can I arrange an hourly taxi for business meetings?",
    "Yes. Send the meeting times and visitor entrances, including any security checks. If one appointment runs late, tell the provider which later stop has a fixed deadline.",
  ],
  [
    "Can I hire a private taxi for sightseeing?",
    "Yes. Plan around timed admission and allow time to explore on foot. Agree where to meet after each visit. Arrange tickets and any guided tour separately.",
  ],
  [
    "Which vehicles are available for hourly taxi hire?",
    "Ask about a saloon for a small party, an MPV for families or a minibus for a group. Confirm the actual vehicle, seats and boot space for your date, especially if passengers or bags join later.",
  ],
  [
    "Can I request additional hours during my journey?",
    "You can ask before the agreed finish time. The driver may have another commitment, so check the revised finish time and additional charge before relying on an extension.",
  ],
  [
    "What is the difference between hourly taxi hire and a standard taxi journey?",
    "A point-to-point taxi covers a particular journey. Hourly hire covers an agreed period that can include several journeys and waiting. If you need only a drop-off and a much later return, compare two separate fares.",
  ],
  [
    "Does the hourly taxi planner confirm my booking?",
    "No. The planner shows a local preview. It does not send an enquiry, check availability, calculate a price, take payment or reserve a taxi. Arrange your booking separately with the provider.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Hourly Taxi Hire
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
