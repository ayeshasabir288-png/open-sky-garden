export const destinations = [
  [
    "centre",
    "Central London",
    "For a Heathrow Airport to hotel transfer in Westminster or Kensington, ask reception which entrance has step-free access from the street. For a meeting in the City, use the office postcode and visitor entrance.",
    "Nelson’s Column in Trafalgar Square",
  ],
  [
    "windsor",
    "Windsor",
    "Staying near Windsor Castle? Leave your cases at the hotel before your visit. If you’re being collected after sightseeing, agree a street and landmark outside the pedestrian areas.",
    "Windsor Castle seen along the tree-lined Long Walk",
  ],
  [
    "oxford",
    "Oxford",
    "For a university visit, give the college name and porter’s lodge. City centre traffic restrictions can affect the approach, so check the nearest permitted stop for your hotel or business appointment.",
    "The Radcliffe Camera in Oxford",
  ],
  [
    "gatwick",
    "Gatwick Airport",
    "Check whether you need Gatwick North or South. Allow for passport control, collecting bags at Heathrow, the road journey and your next airline’s bag-drop and check-in deadlines.",
    "Entrance to Gatwick Airport’s North Terminal",
  ],
  [
    "port",
    "Southampton Cruise Port",
    "Send your ship’s name, sailing date and cruise terminal together. Work back from the boarding deadline and include large cases and mobility equipment when choosing a vehicle.",
    "Cruise ship berthed at Southampton",
  ],
  [
    "wharf",
    "Canary Wharf",
    "For an executive transfer, share the tower name and the street-level meeting point. A building may have separate entrances for visitors, hotel guests and cars approaching from the docks.",
    "Canary Wharf office towers beside the water",
  ],
] as const;

export const comparison = [
  [
    "Door to door",
    "Agreed accessible address",
    "From rank to address",
    "To London Paddington",
    "To stations across London",
    "Piccadilly line stations",
    "Scheduled stops",
  ],
  [
    "Luggage",
    "Confirm case sizes in advance",
    "Check space at the rank",
    "Carry bags to the train",
    "Manage bags on board",
    "Consider stairs and changes",
    "Check operator limits",
  ],
  [
    "Flexibility",
    "Agree stops with provider",
    "Request route with driver",
    "Direct Paddington link",
    "Choose a useful London stop",
    "Change lines for other areas",
    "Depends on service",
  ],
  [
    "Before travel",
    "Arrange car and pickup",
    "Join the official queue",
    "Check timetable and ticket",
    "Check branch and fare",
    "Plan route and payment",
    "Reserve a coach if needed",
  ],
  [
    "Families and groups",
    "Match seats to party",
    "May need several cabs",
    "Useful near Paddington",
    "Useful for Canary Wharf",
    "Easier with light bags",
    "Check seats and pushchairs",
  ],
] as const;

// Owner confirmed LHR advance booking hours only. No immediate dispatch or support commitment.
export const heathrowFaqs = [
  {
    q: "How can I arrange a Heathrow Airport taxi?",
    a: "Share your flight, destination, passenger count and luggage details. Europe Airport Taxi accepts Heathrow requests 24 hours a day, seven days a week, subject to advance booking and vehicle availability. This does not guarantee an immediate car or round-the-clock customer support. Confirm the price and pickup separately.",
  },
  {
    q: "Where can I meet my driver at Heathrow Airport?",
    a: "Use the meeting point in your transfer confirmation. If you’re meeting inside arrivals, check how to recognise your driver and where you’ll walk to the car. Terminal forecourts are for drop-off only.",
  },
  {
    q: "How much does a Heathrow Airport taxi cost?",
    a: "Ask for a quote for your exact route, date and vehicle. Check whether parking, waiting and any additional stops are included. The planner shows no live prices.",
  },
  {
    q: "Can I arrange a taxi from Heathrow to Central London?",
    a: "Yes, request a transfer to your hotel, office or home. Include the full postcode and check the nearest permitted stopping point if the entrance faces a pedestrian street.",
  },
  {
    q: "Can I travel from Heathrow to Gatwick Airport?",
    a: "You can request a private airport-to-airport transfer. Give both flight numbers and the Gatwick departure terminal. Check your connection time with your airline before committing to the journey.",
  },
  {
    q: "Can I arrange transportation to Southampton Cruise Port?",
    a: "Request a transfer from Heathrow to Southampton Cruise Port with the ship and terminal specified. Check your embarkation window with the cruise line and allow for traffic.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "Contact the provider as soon as you know about a delay or terminal change. Ask how it affects the collection time and cost. Check flight monitoring and waiting terms before you travel.",
  },
  {
    q: "Which vehicle suits my passengers and luggage?",
    a: "Use the fleet’s seat and bag limits together. An MPV may suit a family with a pushchair better than a sedan. Give dimensions for golf bags, wheelchairs or other oversized items.",
  },
  {
    q: "Can I request a child seat?",
    a: "Ask in advance and give each child’s age, height and weight. Get confirmation of the seat type, availability and any extra cost before relying on it.",
  },
  {
    q: "Can I arrange a return airport transfer?",
    a: "Select a return journey to preview both legs. Confirm each pickup separately, including your London address, return date and the terminal for your departing flight.",
  },
  {
    q: "Which Heathrow terminal should I use for pickup?",
    a: "Use the terminal where your flight actually arrives. Check the airline and flight number on the day and tell your driver if the arrival terminal changes.",
  },
  {
    q: "Does the journey planner confirm my booking?",
    a: "No. Use Preview Taxi to review the Heathrow journey you entered before contacting a provider. It does not send an enquiry, collect payment or reserve a vehicle. Obtain separate confirmation before travelling.",
  },
];
