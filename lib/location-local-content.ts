// Onda 4 (30/12/2026): unique local content for the /locations/<suburb> pages.
// Text exactly as specified by SEO in DEV-SPEC-lap.md.

export type LocationLocalContent = {
  directAnswer: string;
  h2: string;
  blocks: readonly (readonly [string, string])[];
  faqs: readonly { question: string; answer: string }[];
};

export const locationLocalContent: Record<string, LocationLocalContent> = {
  "broadbeach": {
    directAnswer: "LAP Cleaning Services cleans homes, apartments, offices and short-stay properties in Broadbeach, from the beachside towers near Kurrawa Beach to the offices and shops around Pacific Fair and the Gold Coast Convention and Exhibition Centre. Tell us which service you need, the size of the property and how we can get in, and we will come back with a quote for that property.",
    h2: "Cleaning in Broadbeach: apartments, events and beachside homes",
    blocks: [
      ["Apartment towers close to the beach", "Many Broadbeach homes are apartments in mid-rise and high-rise buildings a short walk from the sand. Salt spray, sand tracked in from the beach and balcony glass are common issues in these buildings. When you ask for a quote, mention the floor, whether the building has a lift booking system, where visitors can park and any rules from building management about contractors, because these details decide how the clean is planned."],
      ["Offices, retail and event venues", "Broadbeach is also a business and events precinct, with Pacific Fair, the convention and exhibition centre and many offices, cafes and shops nearby. Office and corporate cleans here often need to fit around trading hours, so let us know the access window, the areas to cover such as reception, meeting rooms, kitchens and amenities, and whether the clean is a one-off or regular."],
      ["Short stays and holiday apartments", "Broadbeach has a large supply of holiday apartments, and turnovers often run on tight changeover windows. Hosts can share checkout and check-in times, key or lockbox arrangements and the presentation they expect between guests. There is a dedicated page for Airbnb cleaning in Broadbeach and Broadbeach Waters, linked below. For a bond clean in Broadbeach, include the lease end date and any checklist from the agent, and say whether the apartment is already empty."],
    ],
    faqs: [
      { question: "Can you clean a Broadbeach apartment while I am at work?", answer: "Yes, if access can be arranged, for example with a key, a lockbox or through building reception. Tell us how the cleaner can get in and any lift or parking rules for the building when you request the quote." },
      { question: "Do you clean offices near Pacific Fair and the convention centre?", answer: "Yes. LAP accepts office and corporate cleaning enquiries across Broadbeach, including workplaces near Pacific Fair and the Gold Coast Convention and Exhibition Centre. Share the floor area, the rooms to include and your preferred access times." },
      { question: "What should I mention for a beachside apartment clean in Broadbeach?", answer: "Mention sand and salt build-up on floors, balconies and glass, the number of bedrooms and bathrooms, and whether balcony furniture or outdoor areas should be included." },
    ],
  },
  "burleigh-heads": {
    directAnswer: "LAP Cleaning Services provides home, bond, office and Airbnb cleaning in Burleigh Heads, covering the apartments and houses near James Street and Burleigh Beach as well as homes further back towards the national park. Send the service, property size and access details through the quote form and we will reply with a quote for your property.",
    h2: "Cleaning around James Street, Burleigh Beach and the headland",
    blocks: [
      ["Homes near the beach and James Street", "The centre of Burleigh Heads is the James Street precinct, with cafes, restaurants and shops, and Burleigh Beach runs north from Burleigh Head. Homes and apartments close to the beach deal with sand, salt air and busy holiday periods. If your property is in this area, tell us about balcony or courtyard areas, glass and floors, and whether parking near the property is limited."],
      ["Bushland edges and sloping blocks", "Burleigh Head is a cape that rises above the coast, and parts of the suburb sit beside bushland such as Burleigh Head National Park. Homes on sloping blocks or near bush can collect leaf litter, dust and outdoor grime around entries, decks and windows. Mention stairs, decks and outdoor entertaining areas if you want them included in the clean."],
      ["Rentals, bonds and short stays", "Burleigh Heads has many rental homes and holiday lets. For a bond clean, share the lease end date, the number of rooms and any items the agent or owner has listed. For short stays, include changeover times. Hosts can also see the dedicated page for Airbnb cleaning in Burleigh Heads. If you are moving out of a rental near the beach, book the bond clean with enough time before the final inspection, and tell us if carpets, walls or windows are part of the agent's checklist."],
    ],
    faqs: [
      { question: "Do you do bond cleans in Burleigh Heads?", answer: "Yes. Bond cleaning is one of the services LAP offers in Burleigh Heads. Include the move-out date, the size of the property and any checklist from your agent or owner so the quote covers what is required." },
      { question: "Can you clean homes near Burleigh Head National Park?", answer: "Yes. LAP accepts cleaning enquiries across Burleigh Heads, including homes near the national park and along Tallebudgera Creek. Mention stairs, decks and outdoor areas if they should be part of the clean." },
      { question: "Is there parking for cleaners near James Street?", answer: "Parking close to James Street and the beach can be limited at busy times. Let us know where a vehicle can park or if the building has visitor parking, so the clean can be planned." },
    ],
  },
  "surfers-paradise": {
    directAnswer: "LAP Cleaning Services cleans apartments, homes, offices and short-stay properties in Surfers Paradise, including high-rise towers near Cavill Avenue and the beach, and houses and canal homes along the Nerang River. Tell us the building or street, the service you need and the access details, and we will quote for that property.",
    h2: "Cleaning in Surfers Paradise: towers, holiday lets and river homes",
    blocks: [
      ["High-rise apartment buildings", "Surfers Paradise is known for its many high-rise buildings, which are the best-known part of the Gold Coast skyline. In a tower, access usually depends on the building: lifts, foyers, loading areas and visitor parking. When you request a quote, tell us the building name, the floor, how the cleaner can collect keys or fobs, and any rules for contractors set by building management."],
      ["Busy streets around Cavill Avenue", "Cavill Avenue is one of the busiest shopping strips in Queensland and the centre of the suburb's nightlife, and the Gold Coast Highway runs through Surfers Paradise from north to south. Buildings near these streets can be harder to reach at busy times, so mention loading zones, parking and the best time of day for access."],
      ["Canal and river homes", "The Nerang River runs along the north-west of the suburb and through it, and there are houses and canal homes on the river side. For these properties, mention outdoor areas, decks, glass facing the water and any gate or intercom access. Offices and retail spaces in the suburb can also be cleaned outside trading hours where access allows. Share the floor, the areas to cover and the times the building allows contractors in."],
    ],
    faqs: [
      { question: "Can you clean a high-rise apartment in Surfers Paradise?", answer: "Yes. LAP accepts apartment cleaning enquiries in Surfers Paradise. Share the building name, floor, lift or fob access and parking details so the visit can be planned around the building." },
      { question: "Do you clean holiday apartments between guests in Surfers Paradise?", answer: "Yes. Airbnb and short-stay cleaning enquiries are accepted. Include the changeover window, key or lockbox arrangements and the presentation you expect for the next guests." },
      { question: "Do you clean canal homes along the Nerang River in Surfers Paradise?", answer: "Yes. Houses and canal homes on the river side of Surfers Paradise can be included. Mention outdoor areas, decks and water-facing glass if you want them cleaned." },
    ],
  },
  "southport": {
    directAnswer: "LAP Cleaning Services provides home, office, bond, corporate and Airbnb cleaning in Southport, the Gold Coast's central business district, from apartments and offices near the Broadwater to homes on Musgrave Hill. Send the service, property details and access information through the quote form to get a quote.",
    h2: "Cleaning in Southport: offices, apartments and homes by the Broadwater",
    blocks: [
      ["Offices in the Gold Coast CBD", "Southport contains the Gold Coast central business district and is the city's most populous suburb. Office and corporate cleaning enquiries here often involve multi-level buildings, shared foyers and lifts. Tell us the floor, the areas to cover such as workstations, meeting rooms, kitchens and amenities, the access window outside business hours if needed, and whether you want a regular schedule."],
      ["Apartments and homes near the Broadwater", "Southport is bounded to the north-east by The Broadwater, the southern end of Moreton Bay, and Broadwater Parklands sits on the foreshore. Apartments facing the water often have large glass areas and balconies. Mention balcony glass, flyscreens and outdoor areas if they should be included."],
      ["Older homes and rentals", "Musgrave Hill is a neighbourhood in western Southport, and the suburb has a mix of older houses, units and newer apartments. For bond cleans, share the move-out date and any checklist from the agent. For home cleaning, tell us the number of bedrooms and bathrooms and the areas that matter most. Southport is also a transport and health hub, with the Gold Coast University Hospital and the light rail nearby. Workplaces in these areas can ask for cleaning outside busy hours, so include the access window in your request."],
    ],
    faqs: [
      { question: "Do you clean offices in the Southport CBD?", answer: "Yes. LAP accepts office and corporate cleaning enquiries in Southport. Include the floor, the areas to clean, access times and whether the clean is one-off or regular." },
      { question: "Can you clean apartments near Broadwater Parklands?", answer: "Yes. Apartment cleaning enquiries near the Broadwater are accepted. Mention balcony glass, flyscreens and building access such as lifts, fobs and visitor parking." },
      { question: "Do you offer bond cleaning in Southport?", answer: "Yes. Bond cleaning is one of the services LAP offers in Southport. Share the move-out date, the size of the property and any requirements from your agent or owner." },
    ],
  },
  "robina": {
    directAnswer: "LAP Cleaning Services cleans family homes, townhouses, offices and short-stay properties in Robina, a master-planned suburb built around Robina Town Centre, the railway station and nearby Bond University. Tell us the service, the size of the property and your preferred timing, and we will send a quote for your property.",
    h2: "Cleaning in Robina: family homes, townhouses and workplaces",
    blocks: [
      ["Family homes in a master-planned suburb", "Robina was one of the first master-planned residential communities in Australia. Many homes here are family houses with several bedrooms, living areas and outdoor spaces. For a home or bond clean, share the number of bedrooms and bathrooms, whether there are stairs, and any areas such as garages, patios or outdoor furniture you would like included. Before a party or a family visit, some households book a one-off clean; say if that is the case and which rooms matter most."],
      ["Offices and businesses around the town centre", "Robina Town Centre, the railway station and nearby business areas bring offices, clinics and shops to the suburb. For office cleaning, tell us the floor area, the rooms and amenities to include, and the times when the cleaner can access the premises without disrupting staff or customers."],
      ["Students, rentals and short stays", "Bond University is close to Robina, and the suburb has rental homes, townhouses and short-stay properties. For end-of-lease cleans, include the inspection date and any checklist from the agent. Hosts can also see the dedicated page for Airbnb cleaning in Robina. Robina also has townhouses and apartments, where parking for visitors and access through shared entries can matter. Mention stairs, garage access and where a vehicle can park."],
    ],
    faqs: [
      { question: "Do you clean large family homes in Robina?", answer: "Yes. LAP accepts home cleaning enquiries for family homes in Robina. Share the number of bedrooms and bathrooms, stairs and any outdoor areas so the quote matches the property." },
      { question: "Can you clean offices near Robina Town Centre?", answer: "Yes. Office and corporate cleaning enquiries around Robina Town Centre and nearby business areas are accepted. Include the floor area, the areas to cover and your preferred access times." },
      { question: "Do you do end-of-lease cleans for Robina rentals?", answer: "Yes. Bond cleaning is one of the services LAP offers in Robina. Include the inspection date and any checklist from your agent or owner." },
    ],
  },
  "coomera": {
    directAnswer: "LAP Cleaning Services provides home, bond, office and Airbnb cleaning in Coomera, in the northern Gold Coast, including newer homes near Coomera station and Westfield Coomera. Send the service, property size and access details through the quote form and we will reply with a quote.",
    h2: "Cleaning in Coomera: newer homes, growing estates and local businesses",
    blocks: [
      ["Newer homes and estates", "Coomera is one of the northern Gold Coast suburbs that has grown quickly with new housing. Newer homes often have open-plan living areas, multiple bathrooms and outdoor entertaining spaces. For a home clean, tell us the number of bedrooms and bathrooms and whether outdoor areas or garages should be included. If you have just collected the keys to a new home, say whether it is still empty, as this can change how the clean is planned."],
      ["Around the station and shopping centre", "Coomera railway station and Westfield Coomera sit within the suburb, and Dreamworld is one of the nearby reference points listed on this page. Homes close to busy roads and shopping areas can collect dust around entries and windows. Mention if you would like window tracks, flyscreens or entry areas given extra attention."],
      ["Rentals and bond cleans", "With many new homes, Coomera has a steady number of rentals and new owners moving in. For bond or move-in cleans, share the handover or inspection date, whether the property is empty, and any checklist from the agent, owner or builder. Coomera also has offices, shops and hospitality venues around its centres. For commercial cleans, share the floor area, the areas to include and the times when the premises can be accessed."],
    ],
    faqs: [
      { question: "Do you clean new homes in Coomera before moving in?", answer: "Yes. LAP accepts cleaning enquiries for homes in Coomera, including cleans before moving in. Tell us whether the property is empty and the handover date so timing can be confirmed." },
      { question: "Can you do bond cleaning in Coomera?", answer: "Yes. Bond cleaning is one of the services LAP offers in Coomera. Include the inspection date and any checklist from your agent or owner." },
      { question: "Do you clean homes near Coomera station?", answer: "Yes. LAP accepts cleaning enquiries across Coomera, including homes near Coomera station and Westfield Coomera. Mention parking or access details if they affect the visit." },
    ],
  },
  "upper-coomera": {
    directAnswer: "LAP Cleaning Services cleans homes, townhouses and rental properties in Upper Coomera, a residential suburb on the western side of the M1 Pacific Motorway in the northern Gold Coast. Tell us the service, the size of the home and your preferred timing, and we will send a quote for your property.",
    h2: "Cleaning in Upper Coomera: large estates and family homes",
    blocks: [
      ["Large residential estates", "Upper Coomera is a heavily suburban suburb made up of many large residential developments and commercial centres, on the western side of the M1. Homes here are often modern family houses with several bedrooms, open living areas and yards. For a home clean, share the number of bedrooms and bathrooms, and whether outdoor areas, garages or alfresco spaces should be included."],
      ["Commuter households", "Upper Coomera is roughly halfway between Southport and Beenleigh, and many residents commute for work. If nobody will be home during the clean, tell us how the cleaner can get in, such as a lockbox, a key with a neighbour or a garage code, and any pets on the property."],
      ["Schools, parks and family routines", "Family households often plan cleans around school and work routines. Let us know preferred days and times, and whether the clean is a one-off, a regular service or a bond clean at the end of a lease. Some Upper Coomera homes back onto parks or bushland, and outdoor areas can collect leaf litter and dust. Mention patios, decks and outdoor furniture if you would like them included, and tell us about pets that should be kept away from cleaning products."],
    ],
    faqs: [
      { question: "Can you clean my Upper Coomera home while I am at work?", answer: "Yes, if access can be arranged, for example with a lockbox, a key left with someone you trust or a garage code. Share the access details and any pets when you request the quote." },
      { question: "Do you offer regular home cleaning in Upper Coomera?", answer: "LAP accepts home cleaning enquiries in Upper Coomera. Tell us whether you want a one-off or regular clean and your preferred days, and availability will be confirmed when LAP follows up." },
      { question: "Do you do bond cleans in Upper Coomera?", answer: "Yes. Bond cleaning is one of the services LAP offers in Upper Coomera. Include the move-out date and any checklist from your agent or owner." },
    ],
  },
  "hope-island": {
    directAnswer: "LAP Cleaning Services provides Airbnb, home, bond, office and corporate cleaning in Hope Island, a northern Gold Coast suburb surrounded by the Coomera River and home to gated communities such as Sanctuary Cove. Tell us the property type, the service and any gate or estate access details, and we will quote for your property.",
    h2: "Cleaning in Hope Island: waterfront homes, gated estates and short stays",
    blocks: [
      ["Gated communities and estate access", "Hope Island includes three residential areas developed around estates: Sanctuary Cove, a gated community in the north, Boykambil in the east and Santa Barbara in the west. In gated communities, visitors may need to be registered or given a gate code. When you request a quote, tell us how the cleaner can enter the estate and the property, and any rules for contractors."],
      ["Waterfront and canal homes", "The Coomera River bounds Hope Island to the west, north-west and north, and Hope Harbour in the east gives boat access to the river. Waterfront homes often have large glass areas, decks and outdoor entertaining spaces. Mention water-facing glass, decks and outdoor furniture if you want them included."],
      ["Short-stay and holiday properties", "Hope Island has holiday homes and short-stay properties used by visitors. For turnovers, share changeover times, linen arrangements and the presentation you expect between guests. The Airbnb section on this page explains what helps with a turnover quote. Hope Island also has shops, cafes and offices around Hope Island Marketplace. For office or corporate cleaning, share the floor area, the rooms to include and the access times that suit the business."],
    ],
    faqs: [
      { question: "Can your cleaners access gated communities in Hope Island?", answer: "Yes, when access is arranged. If your home is in a gated community such as Sanctuary Cove, tell us how visitors are registered or which gate code or contact to use, and any estate rules for contractors." },
      { question: "Do you clean waterfront homes in Hope Island?", answer: "Yes. LAP accepts cleaning enquiries for waterfront and canal homes in Hope Island. Mention decks, outdoor areas and water-facing glass if they should be included." },
      { question: "Do you provide Airbnb turnover cleaning in Hope Island?", answer: "Yes. LAP accepts Airbnb cleaning enquiries for short-stay properties in Hope Island. Share changeover times, access details and the presentation your listing needs." },
    ],
  },
  "mermaid-beach": {
    directAnswer: "LAP Cleaning Services provides Airbnb, home, bond and office cleaning in Mermaid Beach and nearby Mermaid Waters, a coastal suburb between Broadbeach and Miami. Tell us the service, the property type and access details, and we will send a quote for your property.",
    h2: "Cleaning in Mermaid Beach: beach houses, canal edges and holiday lets",
    blocks: [
      ["Beach houses and apartments", "Mermaid Beach is bounded by the Pacific Ocean to the east, and the Gold Coast Oceanway runs along Hedges Avenue. Homes and apartments close to the beach often deal with sand inside and salt on glass and outdoor areas. Mention balconies, courtyards and glass if you want them included in the clean. The Gold Coast Highway runs through the suburb, and homes facing it can collect more dust on front windows and entries, so mention this if it applies."],
      ["Canal side towards Mermaid Waters", "To the west, the suburb meets the artificial canals of Mermaid Waters. Canal homes often have outdoor entertaining areas, decks and large windows facing the water. Tell us how the home is laid out and how the cleaner reaches the back or side of the property."],
      ["Nobby Beach and short stays", "Nobby Beach is a neighbourhood in the south of Mermaid Beach, and the area has holiday homes and short-stay apartments. For turnovers, include changeover times, key arrangements and linen needs. The Airbnb section on this page covers what helps with a turnover quote. Older beach cottages and newer homes sit side by side in Mermaid Beach, so layouts vary a lot. For a bond clean, include the inspection date and the agent's checklist, and mention stairs or split levels."],
    ],
    faqs: [
      { question: "Do you clean canal homes near Mermaid Waters?", answer: "Yes. LAP accepts cleaning enquiries for canal homes in and around Mermaid Waters. Mention decks, outdoor areas and water-facing glass if they should be included." },
      { question: "Can you clean beach houses in Mermaid Beach?", answer: "Yes. Home and Airbnb cleaning enquiries in Mermaid Beach are accepted. Mention sand on floors, balconies and glass if these areas need extra attention." },
      { question: "Do you provide Airbnb cleaning in Nobby Beach?", answer: "Yes. Nobby Beach is a neighbourhood in the south of Mermaid Beach, and LAP accepts Airbnb cleaning enquiries there. Share changeover times and access details." },
    ],
  },
  "mudgeeraba": {
    directAnswer: "LAP Cleaning Services provides Airbnb, home, bond, office and corporate cleaning in Mudgeeraba, a hinterland suburb known for its village character, older houses on large blocks and nearby acreage. Tell us the service, the size of the property and access details, and we will quote for your property.",
    h2: "Cleaning in Mudgeeraba: village homes, large blocks and acreage",
    blocks: [
      ["Older homes on large blocks", "Mudgeeraba keeps much of its nineteenth-century village character. Most older houses sit on large blocks, alongside much larger farming properties in the area. Larger blocks often mean more outdoor areas, decks and entries that collect dust and leaf litter. Tell us which outdoor areas should be included. Springbrook Road leads from the village towards the hinterland, and properties further out may have gravel driveways; mention the driveway surface and any gates."],
      ["Around Mudgeeraba Village", "Mudgeeraba Village, Firth Park and Springbrook Road are listed on this page as nearby reference points. Homes and businesses around the village may have older layouts, timber floors or separate living areas. Mention floor types and any areas that need special care."],
      ["Acreage and rural properties", "Properties on acreage or along hinterland roads can be further from neighbours, with long driveways and sheds or outdoor areas. Share driveway access, pets or animals on the property, and whether the clean is for the home only or includes other areas. Mudgeeraba Creek runs through the area and is part of the Nerang River catchment. Homes near the creek or on larger blocks can have damp, shaded outdoor areas, so mention decks, paths and outdoor furniture if they should be cleaned."],
    ],
    faqs: [
      { question: "Do you clean acreage properties around Mudgeeraba?", answer: "Yes. LAP accepts cleaning enquiries for larger properties around Mudgeeraba. Share driveway access, the size of the home and whether outdoor areas should be included." },
      { question: "Can you clean older homes in Mudgeeraba Village?", answer: "Yes. LAP accepts home and bond cleaning enquiries in Mudgeeraba, including older homes. Mention floor types and any areas that need special care." },
      { question: "Do you provide Airbnb cleaning in Mudgeeraba?", answer: "Yes. LAP accepts Airbnb cleaning enquiries for short-stay properties in Mudgeeraba. Share changeover times, access details and the presentation your listing needs." },
    ],
  },
  "palm-beach": {
    directAnswer: "Palm Beach sits between Tallebudgera Creek and Currumbin Creek, and LAP Cleaning Services looks after holiday homes, houses, units and workplaces there, with Airbnb turnovers, regular home cleans, bond cleans and office cleaning. Share the type of property, what you need done and how we can get in, and LAP will price the job for that address.",
    h2: "Cleaning in Palm Beach: beachside homes, creek fronts and holiday lets",
    blocks: [
      ["Between two creeks and the ocean", "Palm Beach is bounded by Tallebudgera Creek to the north, the Coral Sea to the east, Currumbin Creek to the south and the Pacific Motorway to the west. Homes near the beach and creeks often deal with sand, salt air and outdoor living areas. If balconies, decks or glass need attention, list them in your request."],
      ["Creek-front homes and units", "Creek-front homes on both the Tallebudgera and Currumbin sides often have outdoor entertaining areas and water views. Describe the layout, any stairs and whether there is gate or side access, plus any outdoor furniture that should be wiped down."],
      ["Holiday homes and short stays", "Palm Beach has holiday homes, units and short-stay properties. Holiday turnovers go more smoothly when the host notes changeover times, how keys are handed over and whether linen is part of the job; the Airbnb section further down this page goes into more detail. Palm Beach also has older beach houses, newer homes and unit blocks. Layouts vary, so share the number of bedrooms and bathrooms, stairs and any outdoor areas, and tenants moving out should add the inspection date and the agent's checklist."],
    ],
    faqs: [
      { question: "Do you clean creek-front homes in Palm Beach?", answer: "Yes. Homes along Tallebudgera Creek and Currumbin Creek are within the area LAP covers. Let us know about decks, stairs and outdoor areas when you ask for a price." },
      { question: "Can you do bond cleaning in Palm Beach?", answer: "Yes. Bond cleaning is one of the services LAP offers in Palm Beach. Include the move-out date and any checklist from your agent or owner." },
      { question: "Do you provide Airbnb cleaning in Palm Beach?", answer: "Yes. Short-stay hosts in Palm Beach can book turnover cleans with LAP. Include changeover times, how the cleaner gets the keys and the standard your listing needs." },
    ],
  },
  "varsity-lakes": {
    directAnswer: "LAP Cleaning Services provides Airbnb, home, bond, office and corporate cleaning in Varsity Lakes, a suburb built around its lakes, the Varsity Lakes railway station and nearby Bond University. Tell us the service, the property type and access details, and we will quote for your property.",
    h2: "Cleaning in Varsity Lakes: townhouses, lakeside homes and rentals",
    blocks: [
      ["Townhouses and homes around the lakes", "Varsity Lakes mixes townhouses, units and family homes around its lakes, including Lake Orr. Townhouses often have two levels, stairs and small courtyards. For a home or bond clean, share the number of levels, bedrooms and bathrooms, and whether courtyards or balconies should be included. Lakeside paths and parks are part of daily life here, and homes close to the water can have damp outdoor areas; mention decks or courtyards that need attention."],
      ["Near the station and Bond University", "The Gold Coast railway line ends at Varsity Lakes railway station, and Bond University is close by. The area has rentals used by students, staff and commuters. For end-of-lease cleans, include the inspection date and any checklist from the agent."],
      ["Offices and short stays", "There are offices and business premises near the station and the motorway. For office cleaning, tell us the areas to cover and access times. Hosts of short-stay properties can use the Airbnb section on this page to see what helps with a turnover quote. The suburb was formed in 2002 when Stephens, Andrews and part of Robina were joined together, and it is bounded by the Pacific Motorway to the west. Homes close to the motorway can collect dust around windows and entries, so mention these areas if they need extra attention."],
    ],
    faqs: [
      { question: "Do you clean townhouses in Varsity Lakes?", answer: "Yes. LAP accepts home and bond cleaning enquiries for townhouses in Varsity Lakes. Share the number of levels, bedrooms and bathrooms, and any courtyards or balconies." },
      { question: "Can you do end-of-lease cleans near Bond University?", answer: "Yes. Bond cleaning is one of the services LAP offers in Varsity Lakes, including rentals near Bond University. Include the inspection date and any checklist from your agent." },
      { question: "Do you clean offices near Varsity Lakes station?", answer: "Yes. Office and corporate cleaning enquiries in Varsity Lakes are accepted. Tell us the areas to cover and the access times that suit the premises." },
    ],
  },
};
