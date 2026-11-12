import { enUi } from "./en-ui";
export const en = {
  meta: {
    title: "Commodity Supply & Logistics",
    description:
      "Iraqi bitumen, sulfur and diesel supply, freight coordination, and vehicle sourcing and transport. Enquire about supply, logistics, or both.",
  },
  hero: {
    eyebrow: "COMMODITIES. CONNECTIONS. MOVEMENT.",
    first: "From source",
    lead: "to ",
    last: "destination.",
    intro: "Commodity supply and logistics coordination.",
    together: "Together, or independently.",
    detail:
      "Iraqi bitumen, sulfur and diesel supply, backed by practical experience in freight and vehicle transport.",
    supply: "Enquire about supply",
    logistics: "Plan your logistics",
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
    heading: ["The supply you need.", "The coordination behind it."],
    intro:
      "Source commodities, arrange transport, or bring both together. Start with the service your business needs.",
    grade: "Grade",
    cards: [
      {
        category: "COMMODITIES",
        title: "Bitumen Supply",
        description:
          "Iraqi bitumen sourced through an established refinery relationship, with supply arrangements tailored to each enquiry.",
        note: "Bulk tankers, jumbo bags and steel drums. Packaging is subject to confirmation for each order.",
        action: "Discuss bitumen supply",
      },
      {
        category: "COMMODITIES",
        title: "Sulfur & Diesel Supply",
        description:
          "Supply coordination for sulfur and diesel. Share the product you need, your quantity and destination to discuss the requirement.",
        note: "Product availability and order details are confirmed for each enquiry.",
        action: "Discuss sulfur or diesel",
      },
      {
        category: "LOGISTICS",
        title: "Freight & Logistics Coordination",
        description:
          "Shipment and truck transport coordination for your cargo. Use our logistics services independently, including for commodities purchased elsewhere.",
        note: "Tell us the cargo, collection point and destination so we can discuss the transport requirements.",
        action: "Discuss your shipment",
      },
      {
        category: "VEHICLES",
        title: "Vehicle Sourcing & Transport",
        description:
          "Auction vehicle sourcing in the United States and Canada, with shipment coordination through Mersin, Türkiye, and truck transport to the Kurdistan Region of Iraq.",
        note: "The experience that started our business continues as a dedicated service.",
        action: "Discuss vehicle transport",
      },
    ],
  },
  about: {
    eyebrow: "OUR STORY",
    heading: [
      "Built on moving vehicles.",
      "Grown through",
      "connecting supply.",
    ],
    routeLabel: "Our vehicle import route",
    route: [
      "United States & Canada",
      "Mersin, Türkiye",
      "Kurdistan Region of Iraq",
    ],
    lead: "{company} began with a practical task: buying auction vehicles in the United States and Canada and arranging their journey to the Kurdistan Region of Iraq.",
    paragraphs: [
      "Shipments passed through Mersin, Türkiye, followed by truck transport to their destination. That work built experience in coordinating the people, cargo and stages of a shipment.",
      "Today, our business also supplies commodities, primarily Iraqi bitumen, alongside sulfur and diesel. An established refinery relationship supports our bitumen sourcing.",
      "The approach remains practical: understand what the customer needs, clarify the arrangements and coordinate the work. Customers can choose supply, logistics, or both.",
    ],
  },
  process: {
    eyebrow: "HOW IT WORKS",
    heading: ["A clear start.", "A coordinated next step."],
    intro:
      "Every requirement is different. We begin with the details that matter to yours.",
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
    eyebrow: "SITES · CARGO · SHIPMENTS",
    title: "Our Work in Pictures",
    intro:
      "Views of ports, cargo and transport. Supplied reference images are labelled as illustrative. Tap a card to enlarge.",
  },
  contact: {
    eyebrow: "START A CONVERSATION",
    heading: ["What do you", "need to move?"],
    intro:
      "Tell us about your supply or logistics requirement. The useful starting points are your product or cargo, quantity and destination.",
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
      "The enquiry form is a preview and cannot send information. Enable JavaScript to enlarge photos and review an enquiry.",
  },
  ui: enUi,
};
export type Dictionary = typeof en;
export type UiMessages = Dictionary["ui"];
