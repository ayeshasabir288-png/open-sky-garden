import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
const questions: [string, string][] = [
  [
    "What is an hourly chauffeur service?",
    "You arrange a private driver and vehicle for an agreed period. The plan covers travel between stops and any waiting you have agreed in advance.",
  ],
  [
    "How does hourly chauffeur hire work?",
    "Choose a start time, estimate how long each visit will take and list the stops. Ask the provider to check the route and send you the total charge and terms before booking.",
  ],
  [
    "How much does a private chauffeur cost per hour?",
    "There is no published hourly rate here. Request a quote for your city, date, duration, vehicle and itinerary. Ask what the total includes and how extra time would be charged.",
  ],
  [
    "Is there a minimum booking duration?",
    "Check the minimum for your location and vehicle before booking. Entering a duration in the planner does not mean the provider can accept it.",
  ],
  [
    "Can I hire a chauffeur for multiple stops?",
    "Yes, you can request several stops. Include the address, arrival deadline and expected departure time for each one so the schedule can be checked.",
  ],
  [
    "Can I hire a chauffeur for a full day?",
    "You can request a full-day chauffeur service. Give the first pickup and final drop-off times so the provider can check availability, any breaks and the total cost.",
  ],
  [
    "Can I change my itinerary during the journey?",
    "Ask before adding a stop or extending the day. The change depends on access, timing and availability. Agree on any additional charge first.",
  ],
  [
    "Is waiting time included in hourly chauffeur hire?",
    "That depends on your agreed terms. Check whether waiting counts towards the booked hours, where the driver can wait and how parking costs are handled.",
  ],
  [
    "Which vehicle is suitable for my journey?",
    "A sedan can suit a solo traveller or couple. Consider an MPV or minibus for a group. Confirm space for bags, mobility equipment and child seats as well as passengers.",
  ],
  [
    "Can I request a chauffeur for business meetings?",
    "Yes. For executive chauffeur hire, share meeting times, building entrances and a contact point for each collection. Allow for security checks at large offices.",
  ],
  [
    "Can I arrange hourly chauffeur hire for sightseeing?",
    "You can plan transport around attractions and walking breaks. Check vehicle access near each sight and arrange admission or a tour guide separately.",
  ],
  [
    "Does the journey planner confirm my booking?",
    "No. It only displays your plan on this page. Nothing is sent to a driver or booking team, and no payment is taken. Arrange and confirm the service separately.",
  ],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20" id="faq">
      <h2 className="mb-9 text-balance text-center text-3xl font-bold sm:text-4xl">
        Frequently Asked Questions About Hourly Chauffeur Hire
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
