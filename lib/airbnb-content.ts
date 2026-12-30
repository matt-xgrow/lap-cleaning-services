// Optional per-page Airbnb content for the LAP SEO package (suburb Airbnb pages).
// Only the pages listed here change; every other service + suburb combination keeps the shared template.

export type Faq = { question: string; answer: string };

export type AirbnbPageOverride = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  answerHeading: string;
  answer: string;
  faqs: Faq[];
};

function airbnbFaqs(area: string, costArea: string): Faq[] {
  return [
    { question: `Do you provide Airbnb cleaning in ${area}?`, answer: `Yes. LAP Cleaning Services accepts Airbnb cleaning enquiries for short-stay properties in ${area}, as part of its Gold Coast service area.` },
    { question: "What can an Airbnb turnover clean include?", answer: "Guest bedrooms and living areas, kitchens, bathrooms, high-use surfaces, floors and general arrival presentation can be discussed. The final scope depends on the property, its condition, access and your priorities." },
    { question: "Can you work around guest changeover times?", answer: "Share your usual checkout and check-in window when you request a quote. LAP confirms whether the timing is available for your property." },
    { question: "What details help with an Airbnb cleaning quote?", answer: "The number of bedrooms and bathrooms, the changeover timing, building, lift, key and parking access, and the presentation or turnover tasks you need." },
    { question: "Is linen service included?", answer: "Linen handling is not assumed. Mention your linen and bed presentation needs when LAP follows up, so they can be included or excluded from the quote." },
    { question: `How much does Airbnb cleaning cost in ${costArea}?`, answer: "Pricing depends on the property size, beds and bathrooms, access, the turnover window and the tasks requested. LAP reviews these details before quoting for the individual property." },
    { question: "How do I request an Airbnb cleaning quote?", answer: "The service is already selected on this page. Add your suburb, choose your timing and provide your name and phone number. Email is optional." },
  ];
}

function singleSuburbPage(suburb: string, title: string, description: string): AirbnbPageOverride {
  return {
    title,
    description,
    h1: `Airbnb cleaning in ${suburb}`,
    intro: `LAP Cleaning Services provides Airbnb cleaning for short-stay hosts in ${suburb}, on the Gold Coast. Each turnover is planned around your guest changeover window, building access and the presentation your listing needs. Request a quote with the suburb, timing and your contact details.`,
    answerHeading: `Is Airbnb cleaning available in ${suburb}?`,
    answer: `Yes. LAP Cleaning Services accepts Airbnb cleaning enquiries in ${suburb}. Availability, scope and timing are confirmed for each property after you send the enquiry.`,
    faqs: airbnbFaqs(suburb, suburb),
  };
}

export const airbnbOverrides: Record<string, AirbnbPageOverride> = {
  "airbnb-cleaning-burleigh-heads": {
    title: "Airbnb Cleaners Burleigh Heads & Burleigh Waters | LAP",
    description: "Airbnb cleaners for short-stay hosts in Burleigh Heads and Burleigh Waters. Turnover cleaning planned around guest changeovers and access.",
    h1: "Airbnb cleaning in Burleigh Heads and Burleigh Waters",
    intro: "LAP Cleaning Services provides Airbnb cleaning for short-stay hosts in Burleigh Heads and nearby Burleigh Waters, on the Gold Coast. Each turnover is planned around your guest changeover window, building access and the presentation your listing needs. Request a quote with the suburb, timing and your contact details.",
    answerHeading: "Is Airbnb cleaning available in Burleigh Heads and Burleigh Waters?",
    answer: "Yes. LAP Cleaning Services accepts Airbnb cleaning enquiries in Burleigh Heads and Burleigh Waters. Availability, scope and timing are confirmed for each property after you send the enquiry.",
    faqs: airbnbFaqs("Burleigh Heads and Burleigh Waters", "Burleigh Heads"),
  },
  "airbnb-cleaning-broadbeach": {
    title: "Airbnb Cleaners Broadbeach & Broadbeach Waters | LAP",
    description: "Airbnb cleaners for short-stay hosts in Broadbeach and Broadbeach Waters. Turnover cleaning planned around guest changeovers, building access and presentation.",
    h1: "Airbnb cleaning in Broadbeach and Broadbeach Waters",
    intro: "LAP Cleaning Services provides Airbnb cleaning for short-stay hosts in Broadbeach and nearby Broadbeach Waters, on the Gold Coast. Each turnover is planned around your guest changeover window, building access and the presentation your listing needs. Request a quote with the suburb, timing and your contact details.",
    answerHeading: "Is Airbnb cleaning available in Broadbeach and Broadbeach Waters?",
    answer: "Yes. LAP Cleaning Services accepts Airbnb cleaning enquiries in Broadbeach and Broadbeach Waters. Availability, scope and timing are confirmed for each property after you send the enquiry.",
    faqs: airbnbFaqs("Broadbeach and Broadbeach Waters", "Broadbeach"),
  },
  "airbnb-cleaning-surfers-paradise": singleSuburbPage(
    "Surfers Paradise",
    "Airbnb Cleaners Surfers Paradise | Turnover Cleans | LAP",
    "Airbnb cleaners for short-stay hosts in Surfers Paradise. Turnover cleaning planned around guest changeovers, building access and presentation. Request a quote.",
  ),
  "airbnb-cleaning-southport": singleSuburbPage(
    "Southport",
    "Airbnb Cleaners Southport, Gold Coast | LAP Cleaning",
    "Airbnb cleaners for short-stay hosts in Southport, Gold Coast. Turnover cleaning planned around guest changeovers, access and presentation. Request a quote.",
  ),
  "airbnb-cleaning-robina": singleSuburbPage(
    "Robina",
    "Airbnb Cleaners Robina, Gold Coast | LAP Cleaning",
    "Airbnb cleaners for short-stay hosts in Robina, Gold Coast. Turnover cleaning planned around guest changeovers, access and presentation. Request a quote.",
  ),
};

// Location pages (/locations/<suburb>) adjusted towards Airbnb searches, without removing the other services.
export type LocationAirbnbFocus = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  area: string;
  sectionTitle: string;
  faqs: Faq[];
};

function locationFocus(suburb: string, area: string, title: string, description: string, h1: string, introArea: string): LocationAirbnbFocus {
  return {
    title,
    description,
    h1,
    area,
    sectionTitle: `Airbnb cleaning in ${suburb}`,
    intro: `LAP Cleaning Services provides Airbnb cleaning for short-stay hosts in ${introArea}, as well as home, bond, office and corporate cleaning in the area. For a turnover, share the changeover timing, access details and the presentation your listing needs, then request a quote.`,
    faqs: [
      { question: `Do you provide Airbnb cleaning in ${suburb}?`, answer: `Yes. LAP Cleaning Services accepts Airbnb cleaning enquiries for short-stay properties in ${area}, as part of its Gold Coast service area.` },
      { question: "What should hosts share for an Airbnb turnover quote?", answer: "The number of bedrooms and bathrooms, the changeover timing, building, lift, key and parking access, and the presentation tasks needed between guests." },
      { question: "Can apartment hosts request Airbnb cleaning?", answer: "Yes. Building access, keys, lifts and parking are useful details to discuss because they affect how a turnover can be planned." },
    ],
  };
}

const mudgeerabaStyleDescription = (suburb: string) => `Airbnb cleaning for short-stay hosts in ${suburb}, plus home, bond, office and corporate cleaning. Tell LAP about the property and timing to request a quote.`;

export const locationAirbnbFocus: Record<string, LocationAirbnbFocus> = {
  "mermaid-beach": locationFocus(
    "Mermaid Beach",
    "Mermaid Beach and Mermaid Waters",
    "Airbnb Cleaners Mermaid Beach & Mermaid Waters | LAP",
    "Airbnb cleaners for short-stay hosts in Mermaid Beach and Mermaid Waters, plus home, bond and office cleaning. Request a quote from LAP.",
    "Airbnb cleaners in Mermaid Beach and Mermaid Waters",
    "Mermaid Beach and Mermaid Waters",
  ),
  mudgeeraba: locationFocus("Mudgeeraba", "Mudgeeraba", "Airbnb Cleaners Mudgeeraba | Cleaning Services | LAP", mudgeerabaStyleDescription("Mudgeeraba"), "Airbnb cleaning and cleaning services in Mudgeeraba", "Mudgeeraba"),
  "palm-beach": locationFocus("Palm Beach", "Palm Beach", "Airbnb Cleaners Palm Beach | Cleaning Services | LAP", mudgeerabaStyleDescription("Palm Beach"), "Airbnb cleaning and cleaning services in Palm Beach", "Palm Beach"),
  "varsity-lakes": locationFocus("Varsity Lakes", "Varsity Lakes", "Airbnb Cleaners Varsity Lakes | Cleaning Services | LAP", "Airbnb cleaning for short-stay hosts in Varsity Lakes, plus home, bond, office and corporate cleaning. Request a quote from LAP.", "Airbnb cleaning and cleaning services in Varsity Lakes", "Varsity Lakes"),
  "hope-island": locationFocus("Hope Island", "Hope Island", "Airbnb Cleaners Hope Island | Cleaning Services | LAP", mudgeerabaStyleDescription("Hope Island"), "Airbnb cleaning and cleaning services in Hope Island", "Hope Island"),
};

// Three Airbnb points for the location pages, taken from the existing Airbnb service content in lib/site-data.ts.
export const locationAirbnbPoints = [
  { title: "Changeover timing", text: "Guest changeovers leave a short window for presentation tasks. Share your usual checkout and check-in window when requesting a quote." },
  { title: "Access", text: "Apartments may involve lifts, keys, parking and building rules. Building access, keys, lifts and parking are useful details to discuss because they affect how a turnover can be planned." },
  { title: "Presentation tasks", text: "Airbnb cleaning can include guest rooms, living areas, kitchens, bathrooms, floors and general arrival presentation. The exact turnover tasks depend on the listing, access and host requirements." },
];

// Location pages whose Airbnb links point to a dedicated /airbnb-cleaning-<suburb> page.
export const locationAirbnbLinks: Record<string, { href: string; text: string; card: boolean }> = {
  broadbeach: { href: "/airbnb-cleaning-broadbeach", text: "Airbnb cleaners in Broadbeach", card: true },
  "surfers-paradise": { href: "/airbnb-cleaning-surfers-paradise", text: "Airbnb cleaners in Surfers Paradise", card: true },
  "burleigh-heads": { href: "/airbnb-cleaning-burleigh-heads", text: "Airbnb cleaners in Burleigh Heads", card: true },
  southport: { href: "/airbnb-cleaning-southport", text: "Airbnb cleaners in Southport", card: false },
  robina: { href: "/airbnb-cleaning-robina", text: "Airbnb cleaners in Robina", card: false },
};

export const airbnbSuburbLinks = [
  { href: "/airbnb-cleaning-burleigh-heads", label: "Airbnb cleaners Burleigh Heads" },
  { href: "/airbnb-cleaning-broadbeach", label: "Airbnb cleaners Broadbeach" },
  { href: "/airbnb-cleaning-surfers-paradise", label: "Airbnb cleaners Surfers Paradise" },
  { href: "/airbnb-cleaning-southport", label: "Airbnb cleaners Southport" },
  { href: "/airbnb-cleaning-robina", label: "Airbnb cleaners Robina" },
  { href: "/locations/mermaid-beach", label: "Airbnb cleaners Mermaid Beach" },
  { href: "/locations/mudgeeraba", label: "Airbnb cleaners Mudgeeraba" },
  { href: "/locations/palm-beach", label: "Airbnb cleaners Palm Beach" },
  { href: "/locations/varsity-lakes", label: "Airbnb cleaners Varsity Lakes" },
  { href: "/locations/hope-island", label: "Airbnb cleaners Hope Island" },
];

// A4: one sentence per scope card, replacing the repeated template sentence.
export const scopeCardCopy: Record<string, string> = {
  "Guest bedrooms and living areas": "Describe how the guest bedrooms and living areas should look when the next guests arrive.",
  "Kitchens, bathrooms and high-use surfaces": "Mention the kitchen, bathroom and high-use surfaces that matter most between guest stays.",
  "Floors and general arrival presentation": "Note any floor care or general presentation details that are part of your guest-ready standard.",
  "Property access and timing requirements": "Share how the cleaner can access the property and the changeover window between guests.",
  "Kitchens and food-preparation surfaces": "List the kitchen and food-preparation surfaces you would like prioritised in your home.",
  "Bathrooms and high-use wet areas": "Describe the bathrooms and wet areas that need the most attention.",
  "Bedrooms, living rooms and shared spaces": "Tell LAP which bedrooms, living rooms and shared spaces matter most to your household.",
  "Floors, accessible surfaces and general presentation": "Share the floors and accessible surfaces you would like included in the clean.",
  "Reception and client-facing areas": "Describe the reception and client-facing areas that shape the first impression of your office.",
  "Workstations and accessible office surfaces": "Note the workstations and office surfaces that should be part of the scope.",
  "Shared kitchens, break rooms and amenities": "Mention the shared kitchens, break rooms and amenities your team uses.",
  "Floors, internal glass and common touchpoints": "Share any floors, internal glass or common touchpoints you would like discussed.",
  "Kitchen surfaces, cupboards and accessible fittings": "List the kitchen surfaces, cupboards and fittings that matter for the handover.",
  "Bathrooms, bedrooms and living areas": "Describe the bathrooms, bedrooms and living areas included in the rental.",
  "Floors, skirting areas and general presentation": "Note the floors, skirting areas and presentation details expected at handover.",
  "Internal areas discussed from the property details": "Share the internal areas of the property so the scope can be discussed from those details.",
  "Reception, meeting and client-facing zones": "Describe the reception, meeting and client-facing zones at your site.",
  "Shared work areas and accessible surfaces": "Note the shared work areas and accessible surfaces used by your team.",
  "Amenities, kitchens and staff common areas": "Mention the amenities, kitchens and staff common areas that are part of the site.",
  "Floors, touchpoints and presentation details": "Share the floors, touchpoints and presentation details that matter for your workplace.",
};
