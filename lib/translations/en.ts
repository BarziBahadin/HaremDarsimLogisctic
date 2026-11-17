import { enUi } from "./en-ui";
export const en = {
  meta: {
    title: "Commodity Supply & Logistics",
    description:
      "Iraqi bitumen, sulfur and diesel supply, freight coordination, and vehicle sourcing and transport. Email about bitumen, logistics, or both.",
  },
  hero: {
    eyebrow: "MERSİN, TÜRKİYE · ESTABLISHED 2022",
    first: "Commodity supply.",
    lead: "",
    last: "Logistics coordinated.",
    intro: "Bitumen, sulfur and diesel, with freight coordination and vehicle transport.",
    together: "Supply and transport can be arranged together or separately.",
    detail:
      "Iraqi bitumen grades 60/70 and 50/70. Packaging and delivery arrangements confirmed per shipment.",
    supply: "Email sales",
    logistics: "Call Türkiye",
    diagramLabel:
      "Service overview: commodity supply and logistics coordination are available independently or together.",
    diagramHeading: "ONE CONNECTED APPROACH",
    requirement: "Your requirement",
    supplyLabel: "Commodity supply",
    source: "Source & arrange",
    logisticsLabel: "Logistics coordination",
    move: "Plan & move",
    destination: "Your destination",
    diagramFooter: "SUPPLY / LOGISTICS / BOTH",
    capabilities: [
      "IRAQI BITUMEN",
      "SULFUR & DIESEL",
      "FREIGHT COORDINATION",
      "VEHICLE TRANSPORT",
    ],
  },
  services: {
    eyebrow: "WHAT WE DO",
    heading: ["Products and transport.", "Choose what you need."],
    intro:
      "Start with a product or transport requirement. Availability, specifications, documentation and delivery terms must be confirmed for your order.",
    grade: "Grade",
    products: [
      { name: "Bitumen", detail: "Iraq · 60/70 and 50/70. Bulk tankers, jumbo bags or steel drums, subject to order confirmation." },
      { name: "Sulfur", detail: "Specify the grade, quantity and destination. Origin, packaging and documents are confirmed with the quotation." },
      { name: "Diesel", detail: "Specify the required specification, quantity and destination. Product and delivery details are confirmed with the quotation." },
    ],
    cards: [
      {
        category: "COMMODITIES",
        title: "Commodity supply",
        description: "Iraqi bitumen, sulfur and diesel. Choose a product below to prepare a specific enquiry.",
        note: "FOB arrangements. Quantities, specifications, documentation and payment terms are agreed per shipment.",
        action: "Request a supply quotation",
      },
      {
        category: "LOGISTICS",
        title: "Freight coordination",
        description: "Shipment and truck transport coordination, including cargo purchased from other suppliers.",
        note: "Provide cargo type, weight or volume, collection point and destination. The route and transport arrangements are agreed for each shipment.",
        action: "Plan your logistics",
      },
      {
        category: "VEHICLES",
        title: "Vehicle sourcing & transport",
        description: "Auction vehicles from the United States and Canada, shipped via Mersin, Türkiye, with onward truck transport to the Kurdistan Region of Iraq.",
        note: "Provide vehicle details, collection location and final destination to establish the sourcing and transport requirements.",
        action: "Enquire about vehicle transport",
      },
    ],
  },
  about: {
    eyebrow: "OUR STORY",
    heading: ["From vehicle imports", "to commodity supply."],
    facts: {"established": "Established", "registered": "Registered in", "tax": "Tax number", "name": "Registered company"},
    routeLabel: "Our vehicle import route",
    route: [
      "United States & Canada",
      "Mersin, Türkiye",
      "Kurdistan Region of Iraq",
    ],
    lead: "{company} began by sourcing auction vehicles in the United States and Canada and coordinating their shipment through Mersin to the Kurdistan Region of Iraq.",
    paragraphs: [
      "Today, the business also coordinates Iraqi bitumen, sulfur and diesel supply. Customers can request commodity supply, logistics, or both.",
    ],
  },
  process: {
    eyebrow: "HOW IT WORKS",
    heading: ["How to request a quotation."],
    intro:
      "A useful enquiry starts with the product or cargo, quantity, origin and destination.",
    steps: [
      {
        title: "Tell us what you need",
        body: "Share your product or cargo, quantity, origin and destination. Let us know if you need supply, logistics, or both.",
      },
      {
        title: "Clarify the arrangements",
        body: "We review the requirement with you and discuss availability, packaging and the relevant transport arrangements.",
      },
      {
        title: "Coordinate the work",
        body: "Once the details are agreed, we coordinate the supply, logistics, or combined service for your order.",
      },
    ],
  },
  work: {
    eyebrow: "PORTS · CARGO · ROAD TRANSPORT",
    title: "Logistics in pictures.",
    intro: "Illustrative views of ports, cargo handling and road transport. Select a photo to enlarge.",
  },
  contact: {
    eyebrow: "START A CONVERSATION",
    heading: ["Contact sales."],
    intro:
      "Email your product or cargo, quantity and destination, or call the Iraq or Türkiye number below. Include any specification or document requirements.",
  },
  footer: {
    tagline: "Supply. Coordination. Movement.",
    services: "Our services",
    enquiries: "Enquiries",
    navigation: "Footer navigation",
    legalPending:
      "Provisional display name · Registered identity to be confirmed",
    top: "Back to top",
    noScript:
      "Email or call sales using the contact details above. The email preparation tool requires JavaScript.",
  },
  ui: enUi,
};
export type Dictionary = typeof en;
export type UiMessages = Dictionary["ui"];
