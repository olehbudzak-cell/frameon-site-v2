import type { ServiceSlug } from "./types";

export type GuideSection = {
  h2: string;
  paras?: string[];
  list?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  after?: string[];
  /** Own site photos shown after the section text. */
  gallery?: { src: string; caption: string }[];
  /** Built-in diagram to show in the section. */
  diagram?: "mf-section";
};

export type Guide = {
  slug: string;
  service: ServiceSlug;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  /** Short card text on the guides index. */
  summary: string;
  published: string;
  updated: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "mf-ceiling-cost-london",
    service: "mf-ceilings",
    image: "/portfolio/mf-ceilings/01-b31.webp",
    imageAlt: "MF suspended ceiling grid being installed on a London site",
    metaTitle: "MF Ceiling Cost per m² in London (2026 Labour Guide) | Frameon",
    metaDescription: "What an MF suspended ceiling costs per m² in London: labour from £28/m², worked examples for 10–30 m² rooms, what changes the price and what to send for an exact quote.",
    h1: "MF Ceiling Cost per m² in London",
    lead: "A clear guide to what you pay for an MF suspended plasterboard ceiling in London: how it is measured, worked examples by room size and what pushes the price up or down.",
    summary: "Labour from £28/m², worked examples for 10–30 m² rooms and what changes the price.",
    published: "2026-12-01",
    updated: "2026-12-10",
    sections: [
      {
        h2: "The short answer",
        paras: [
          "Our labour price for an MF suspended ceiling in London starts from £28 per m² of ceiling. That covers setting the level with a laser, fixing the perimeter, hanging and levelling the grid, and boarding with cut-outs for lights and hatches.",
          "Materials are quoted separately and paid by the client. We give you a full list of what the ceiling needs, so you can see exactly where the money goes and compare quotes like for like.",
        ],
      },
      {
        h2: "How an MF ceiling is measured",
        paras: [
          "MF ceilings are priced by the area of the ceiling: room length × room width, in square metres. A room 4 m by 5 m is 20 m². Bulkheads, drops and boxing around beams are measured separately, because they take more time per metre than the flat ceiling.",
        ],
      },
      {
        h2: "Worked examples (labour only)",
        table: {
          caption: "MF ceiling labour cost at £28 per m²",
          head: ["Ceiling area", "Typical space", "Labour from"],
          rows: [
            ["10 m²", "Bathroom or small bedroom", "£280"],
            ["15 m²", "Double bedroom", "£420"],
            ["20 m²", "Living room or kitchen", "£560"],
            ["30 m²", "Open-plan kitchen and living area", "£840"],
            ["50 m²", "Small office or flat floor", "£1,400"],
          ],
        },
        after: [
          "These are starting prices for a single layer of standard board at normal room height. The next section shows what moves the price.",
        ],
      },
      {
        h2: "Ceilings with bulkheads (labour only)",
        paras: [
          "Many kitchens and open-plan rooms have a dropped bulkhead to hide extraction, pipes or a steel beam. The flat ceiling is priced per m² and the bulkhead per metre run; our labour rate for boxing and bulkheads starts from £32 per metre.",
        ],
        table: {
          caption: "MF ceiling at £28/m² plus bulkhead at £32/m",
          head: ["Job", "Calculation", "Labour from"],
          rows: [
            ["Kitchen: 20 m² ceiling + 6 m bulkhead", "£560 + £192", "£752"],
            ["Open plan: 30 m² ceiling + 10 m bulkhead", "£840 + £320", "£1,160"],
            ["Loft room: 25 m² ceiling + 4 m bulkhead", "£700 + £128", "£828"],
          ],
        },
        gallery: [
          { src: "/portfolio/mf-ceilings/05-b26.webp", caption: "MF grid with a boarded bulkhead below" },
          { src: "/portfolio/mf-ceilings/04-a97.webp", caption: "MF ceiling grid over a long open-plan room" },
        ],
      },
      {
        h2: "Sloped and vaulted ceilings",
        paras: [
          "In loft conversions the ceiling often follows the roof. MF furring can be fixed along the slope as well as across flat sections, so one system covers the whole room. Sloped areas are measured on the slope, not on the floor plan, and skylight openings are trimmed as part of the job.",
        ],
        gallery: [
          { src: "/portfolio/mf-ceilings/08-a87.webp", caption: "MF grid across sloped and flat ceiling sections" },
          { src: "/portfolio/mf-ceilings/01-b31.webp", caption: "MF ceiling grid under a vaulted roof, skylight trimmed" },
        ],
      },
      {
        h2: "What changes the price",
        list: [
          "Number of board layers: two layers take longer to fix than one.",
          "Acoustic or fire-rated build-ups: specified systems need extra layers, insulation or specific board and fixing patterns.",
          "Ceiling height and access: high ceilings and stairwells need towers or platforms.",
          "Depth of the drop: a deep void needs longer hangers and more care to keep the grid rigid.",
          "Cut-outs and hatches: many downlights, speakers or access panels add time.",
          "Level changes: bulkheads, steps in the ceiling and boxing round beams are priced per metre.",
          "Site conditions: parking, lifts, working hours and how clear the room is.",
        ],
      },
      {
        h2: "What the materials include",
        paras: [
          "A typical MF ceiling uses perimeter angle, hangers and fixings into the structure, primary channels, secondary MF ceiling sections, plasterboard and screws. Acoustic and fire-rated ceilings add the board type and insulation that the chosen system calls for.",
          "We follow the manufacturer's tables for spacings and fixings for the board and number of layers you choose. If your architect or contractor has specified a system, we build exactly to it. New to MF? Read [what an MF ceiling is and how it works](/guides/what-is-an-mf-ceiling).",
        ],
      },
      {
        h2: "What is not in the labour price",
        list: [
          "Taping, jointing and skimming: finishing works are agreed individually on site.",
          "Electrical work: we form the cut-outs; your electrician fits and connects the lights.",
          "Removing old ceilings and taking away waste, unless agreed in the quote.",
        ],
      },
      {
        h2: "How to get an exact price",
        paras: [
          "Send us a few photos of the room, the rough sizes and your postcode on WhatsApp, or the drawings if you have them. Tell us what needs to be hidden above the ceiling and whether it needs to be acoustic or fire-rated. We reply with a price the same day.",
          "New clients get 15% off their first job. You can also use the calculator on our [MF ceilings page](/services/mf-ceilings).",
        ],
      },
    ],
    faq: [
      { q: "How much does an MF ceiling cost per m² in London?", a: "Our labour price starts from £28 per m². Materials are quoted separately and paid by the client, so the total depends on the board type and number of layers." },
      { q: "How much is an MF ceiling for a 20 m² room?", a: "For a single layer of standard board at normal height, labour starts from £560 (20 m² × £28). Acoustic or fire-rated build-ups, high ceilings and lots of cut-outs add to that." },
      { q: "Is an MF ceiling more expensive than a battened ceiling?", a: "It usually takes a little more material, but the grid is adjustable and stays flat, so you avoid the twisting and uneven finish you can get with timber battens." },
      { q: "How is a bulkhead priced?", a: "Per metre run. Our labour rate for boxing and bulkheads starts from £32 per metre, on top of the ceiling area at £28 per m²." },
      { q: "Do you supply the materials?", a: "Our prices are labour only. We give you a full list of the materials the ceiling needs, and you buy them or have them delivered to site." },
    ],
  },
  {
    slug: "what-is-an-mf-ceiling",
    service: "mf-ceilings",
    image: "/portfolio/mf-ceilings/02-b25.webp",
    imageAlt: "MF ceiling grid with the skylight opening framed, before boarding",
    metaTitle: "MF Ceiling: What It Is, How It Works and When to Use One | Frameon",
    metaDescription: "An MF ceiling is a metal furring grid hung below the structure and boarded with plasterboard. How it works, when to use one, MF vs battens vs grid tiles, and how it is installed.",
    h1: "What Is an MF Ceiling?",
    lead: "MF stands for metal furring. An MF ceiling is a flat plasterboard ceiling fixed to a light steel grid that hangs below the structure, at the level you choose.",
    summary: "How a metal furring ceiling works, when to use one and how it compares with battens and grid tiles.",
    published: "2026-12-01",
    updated: "2026-12-10",
    sections: [
      {
        h2: "MF ceiling in one sentence",
        paras: [
          "An MF ceiling is a grid of steel channels hung from the floor or roof above on adjustable hangers, levelled with a laser and boarded with plasterboard, so you get a perfectly flat ceiling with a void above it for services.",
        ],
      },
      {
        h2: "The parts of an MF ceiling",
        list: [
          "Perimeter angle: fixed round the walls at the finished ceiling level.",
          "Hangers: adjustable fixings from the structure above that carry the grid.",
          "Primary channels: the main steel members, hung from the hangers.",
          "Secondary MF sections: clipped across the primaries; the plasterboard is screwed to these.",
          "Plasterboard: one or two layers, standard, acoustic, fire-rated or moisture-resistant.",
        ],
        diagram: "mf-section",
      },
      {
        h2: "When an MF ceiling is the right choice",
        list: [
          "Hiding services: ducts, pipes, cables and ventilation run in the void above.",
          "Levelling an uneven ceiling: old joists, beams and sagging lath and plaster can be hidden below a new flat plane.",
          "Dropping the ceiling to a set height: for example over a kitchen, in a corridor or under a mezzanine.",
          "Acoustic and fire upgrades: extra layers, insulation and specified boards can be added to the grid.",
          "Basements, loft conversions, flats and offices, where the structure above is concrete, steel or timber.",
        ],
      },
      {
        h2: "MF ceilings on sloped and vaulted roofs",
        paras: [
          "An MF ceiling does not have to be flat. In loft conversions the furring can follow the rafters on the slope and run level across the flat section, with skylight openings trimmed in the grid. One system then covers the whole room, and the board line stays straight even where old rafters are not.",
        ],
        gallery: [
          { src: "/portfolio/mf-ceilings/03-a86.webp", caption: "Sloped ceiling in MF furring channel" },
          { src: "/portfolio/mf-ceilings/02-b25.webp", caption: "MF grid with the skylight opening framed" },
        ],
      },
      {
        h2: "MF ceiling vs timber battens vs grid tiles",
        table: {
          caption: "How the three common ceiling options compare",
          head: ["", "MF ceiling", "Timber battens", "Grid with tiles"],
          rows: [
            ["Finish", "Flat plasterboard, finished like any ceiling", "Flat plasterboard, can follow joist movement", "Visible grid with lift-out tiles"],
            ["Adjustable level", "Yes, any drop within the hanger range", "Limited, follows the joists", "Yes"],
            ["Stays flat", "Steel does not twist or shrink", "Timber can twist and shrink", "Yes"],
            ["Access above", "Through access hatches", "Through access hatches", "Lift any tile"],
            ["Typical use", "Homes, flats, shops, offices", "Small domestic ceilings", "Offices, schools, retail"],
          ],
        },
      },
      {
        h2: "How we install an MF ceiling",
        list: [
          "Set the finished level with a laser and agree it with you before we start.",
          "Fix the perimeter angle to the walls on the line.",
          "Fix hangers to the structure and hang the primary channels.",
          "Clip the secondary sections across and level the whole grid.",
          "Board the ceiling in one or two layers, forming cut-outs for lights, speakers and access hatches as we go.",
        ],
        after: [
          "Spacings for hangers, channels and screws follow the manufacturer's tables for the board and number of layers. Fire-rated and acoustic ceilings are built to the tested system that is specified.",
        ],
        gallery: [
          { src: "/portfolio/mf-ceilings/10-b33.webp", caption: "MF grid installed from a mobile tower" },
          { src: "/portfolio/mf-ceilings/09-b20.webp", caption: "Corridor MF ceiling with fire board above" },
        ],
      },
      {
        h2: "Mistakes that cause cracked or wavy ceilings",
        list: [
          "Hangers too far apart for the board weight, so the grid sags between them.",
          "Grid not levelled before boarding; every dip shows once the ceiling is painted.",
          "Hangers fixed into weak material instead of the structure.",
          "No allowance for access: no hatch where valves, dampers or junctions need servicing.",
          "Mixing systems or boards that are not part of the specified fire or acoustic system.",
        ],
      },
      {
        h2: "How much height does an MF ceiling take?",
        paras: [
          "The grid itself is shallow; how far the ceiling drops depends on what has to fit above it. With no services, it can sit close to the structure. With ducts or drainage, the level is set to clear the deepest item. We agree the finished level with you before any fixing starts.",
        ],
      },
      {
        h2: "Price",
        paras: [
          "Our labour price for MF ceilings in London starts from £28 per m², materials separate. See the [MF ceiling cost guide](/guides/mf-ceiling-cost-london) for worked examples by room size, or our [MF ceilings service page](/services/mf-ceilings).",
        ],
      },
    ],
    faq: [
      { q: "What does MF stand for in ceilings?", a: "MF stands for metal furring: the light steel channels that make up the grid the plasterboard is fixed to." },
      { q: "Is an MF ceiling the same as a suspended ceiling?", a: "It is a type of suspended ceiling. An MF ceiling is finished in plasterboard, so it looks like a normal flat ceiling, unlike a grid ceiling with lift-out tiles." },
      { q: "Can you fit downlights in an MF ceiling?", a: "Yes. We form the cut-outs as we board, and your electrician fits and connects the lights." },
      { q: "Can an MF ceiling be fire-rated or acoustic?", a: "Yes. We build to the specified manufacturer system, with the board type, number of layers and insulation it requires." },
      { q: "Can an MF ceiling follow a sloped roof?", a: "Yes. The furring can run along the slope and level across flat sections, with skylight openings trimmed in the grid." },
    ],
  },
  {
    slug: "stud-partition-cost-london",
    service: "stud-partitions",
    image: "/portfolio/stud-partitions/01-b43.webp",
    imageAlt: "Metal stud partition framed on a London site",
    metaTitle: "Stud Partition Wall Cost in London (2026 Labour Guide) | Frameon",
    metaDescription: "What a stud partition wall costs in London: labour from £30/m², how walls are measured, worked examples, what changes the price and Building Regulations sound rules for bedroom walls.",
    h1: "Stud Partition Wall Cost in London",
    lead: "How much it costs to build a metal or timber stud wall in London: how the price is worked out, real examples by wall size and what makes a partition cost more.",
    summary: "Labour from £30/m², worked examples by wall size, what changes the price and Part E sound rules.",
    published: "2026-12-01",
    updated: "2026-12-10",
    sections: [
      {
        h2: "The short answer",
        paras: [
          "Our labour price for a stud partition wall in London starts from £30 per m² of wall. That covers laser set-out, fixing tracks, standing studs at 600 mm centres, framing door openings and boarding both faces.",
          "Materials are quoted separately and paid by the client. We list everything the wall needs, so there are no hidden extras in the price.",
        ],
      },
      {
        h2: "How a partition is measured",
        paras: [
          "A stud wall is priced by its area: length × height, in square metres. A wall 3 m long and 2.4 m high is 7.2 m². Door openings are framed as part of the wall.",
        ],
      },
      {
        h2: "Worked examples (labour only)",
        table: {
          caption: "Stud partition labour cost at £30 per m²",
          head: ["Wall size", "Area", "Labour from"],
          rows: [
            ["3.0 m × 2.4 m (split a bedroom)", "7.2 m²", "£216"],
            ["4.0 m × 2.4 m (home office)", "9.6 m²", "£288"],
            ["5.0 m × 2.7 m (period flat)", "13.5 m²", "£405"],
            ["6.0 m × 2.4 m (loft or basement)", "14.4 m²", "£432"],
          ],
        },
        after: [
          "These are starting prices for a standard build-up with one layer of board each side. The next section shows what moves the price.",
        ],
      },
      {
        h2: "What changes the price",
        list: [
          "Build-up: acoustic walls with mineral wool and double layers take longer than a standard wall.",
          "Fire rating: fire-rated walls need the board, layers and details of the specified system.",
          "Moisture-resistant board for bathrooms, kitchens and utility rooms.",
          "Height: tall walls and stairwells need longer studs, more fixings and access equipment.",
          "Openings: several doors, borrowed lights or service openings add framing time.",
          "Heavy fixings: noggins or plywood pattresses for radiators, TVs, kitchen units and basins.",
          "Uneven floors and ceilings, sloping loft ceilings and angled walls.",
        ],
      },
      {
        h2: "Sound rules for bedroom and bathroom walls",
        paras: [
          "In England, Building Regulations Part E (requirement E2) says that new internal walls between a bedroom or a room with a WC and other rooms should give reasonable sound resistance. The guidance sets a minimum of 40 dB Rw, measured in a laboratory, for these walls.",
          "This does not apply to walls that contain a door, or to the wall between an en-suite and its bedroom. In practice, a stud wall with mineral wool between the studs and the right board meets it. Tell us which rooms the wall separates and we will suggest the build-up.",
        ],
      },
      {
        h2: "What is not in the labour price",
        list: [
          "Taping, jointing and skimming: finishing works are agreed individually on site.",
          "Electrics and plumbing in the wall; we leave openings and noggins where you need them.",
          "Doors, frames and ironmongery, unless agreed in the quote.",
        ],
      },
      {
        h2: "How to get an exact price",
        paras: [
          "Send a photo of the room, the wall length and height, where the door goes and your postcode on WhatsApp, or the drawings if you have them. We reply with a price the same day. New clients get 15% off their first job. Not sure which frame to use? Read [metal vs timber stud walls](/guides/metal-vs-timber-stud-walls).",
        ],
      },
    ],
    faq: [
      { q: "How much does a stud wall cost in London?", a: "Our labour price starts from £30 per m² of wall. A typical 3 m × 2.4 m partition is 7.2 m², so labour starts from £216, with materials quoted separately." },
      { q: "How long does it take to build a stud partition?", a: "A typical room partition with a door is usually framed and boarded in one to two days, depending on size and build-up." },
      { q: "Do I need Building Regulations for a stud wall?", a: "Walls around bedrooms and rooms with a WC should meet the Part E sound guidance, and some layout changes affect fire escape routes. Check with your building control body; we build to the build-up you need." },
      { q: "Is a metal stud wall cheaper than timber?", a: "Our labour price starts from £30 per m² for either. The better choice depends on the room; see our metal vs timber stud walls guide." },
    ],
  },
  {
    slug: "metal-vs-timber-stud-walls",
    service: "stud-partitions",
    image: "/portfolio/stud-partitions/03-a95.webp",
    imageAlt: "Stud partition with a framed doorway",
    metaTitle: "Metal vs Timber Stud Walls: Which Should You Choose? | Frameon",
    metaDescription: "Metal stud or timber stud partition? How they compare for straightness, speed, fixings, sound, fire and damp, and which one to use in bedrooms, kitchens, bathrooms and lofts.",
    h1: "Metal vs Timber Stud Walls: Which Should You Choose?",
    lead: "Both make a good partition. The right choice depends on the room, what you will hang on the wall and the build-up you need. Here is how they compare.",
    summary: "How metal and timber studs compare for straightness, fixings, sound, fire and damp, room by room.",
    published: "2026-12-01",
    updated: "2026-12-10",
    sections: [
      {
        h2: "The short answer",
        paras: [
          "Metal stud is our default for most partitions: it is straight, light, quick to install and does not twist or shrink. Timber stud is useful where you want to fix heavy items almost anywhere on the wall, or where the rest of the structure is timber and you need to tie into it.",
        ],
      },
      {
        h2: "Side-by-side comparison",
        table: {
          caption: "Metal stud vs timber stud partitions",
          head: ["", "Metal stud", "Timber stud"],
          rows: [
            ["Straightness", "Factory-made, stays straight", "Can twist, bow or shrink as it dries"],
            ["Speed", "Quick to cut and fix", "Slower to straighten and fix"],
            ["Heavy fixings", "Needs noggins or pattresses where planned", "Can fix into studs anywhere on the line"],
            ["Sound", "Good with mineral wool and acoustic board", "Good with mineral wool and acoustic board"],
            ["Fire", "Non-combustible frame; tested systems widely available", "Combustible frame; follow the specified system"],
            ["Damp areas", "Does not rot", "Needs treated timber"],
            ["Labour price (Frameon)", "From £30/m²", "From £30/m²"],
          ],
        },
      },
      {
        h2: "Which to use, room by room",
        list: [
          "Bedrooms and home offices: metal stud with mineral wool and acoustic board.",
          "Kitchens: either; plan noggins or plywood where wall units will hang.",
          "Bathrooms: metal stud with moisture-resistant board, with pattresses for basins and toilets.",
          "Lofts: metal or timber; timber can be easier where the wall ties into rafters and sloping ceilings.",
          "Stairs, corridors and walls near boilers: build to the fire-rated system that is required.",
          "Commercial fit-outs and offices: metal stud, usually to a specified system.",
        ],
      },
      {
        h2: "Hanging TVs, radiators and kitchen units",
        paras: [
          "On a metal stud wall, tell us before we board where heavy items go. We fix timber noggins or plywood pattresses between the studs at those points, so the fixings go into something solid. On timber stud, you can fix into the studs themselves, but noggins still help for wide items.",
        ],
      },
      {
        h2: "Sound and fire",
        paras: [
          "The frame matters less than the build-up. Mineral wool between the studs, the right board and the number of layers decide how quiet the wall is and what fire rating it can reach. Walls between bedrooms or rooms with a WC and other rooms should meet the Part E guidance of 40 dB Rw, which a well-built stud wall with insulation achieves.",
        ],
      },
      {
        h2: "Price",
        paras: [
          "Our labour price starts from £30 per m² for metal or timber stud partitions, materials separate. See the [stud partition cost guide](/guides/stud-partition-cost-london) for worked examples by wall size, or our [stud partitions page](/services/stud-partitions).",
        ],
      },
    ],
    faq: [
      { q: "Is metal stud better than timber?", a: "For most partitions, yes: it stays straight, is quick to install and does not shrink or rot. Timber is useful where you want to fix heavy items anywhere on the wall." },
      { q: "Can you hang a TV on a metal stud wall?", a: "Yes, if we fit a noggin or plywood pattress at that point before boarding. Tell us where heavy items will go when we set out the wall." },
      { q: "Which is quieter, metal or timber stud?", a: "Both can be quiet. Sound insulation comes mainly from mineral wool between the studs and the board type and number of layers." },
      { q: "Is a metal stud wall cheaper?", a: "Our labour price starts from £30 per m² for either. Material costs depend on the stud size and board you choose." },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
export const guidesForService = (slug: string) => guides.filter((g) => g.service === slug);

/** Footer / link label for the guides section, per language. Guides are in English. */
export const GUIDES_LABEL: Record<string, string> = { en: "Guides", uk: "Гіди", ru: "Гайды", pl: "Poradniki", ro: "Ghiduri", es: "Guías", pt: "Guias", it: "Guide" };
