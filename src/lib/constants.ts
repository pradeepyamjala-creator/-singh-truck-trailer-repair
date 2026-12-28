import { ServiceCategory, FAQItem, GalleryItem } from '@/types';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://singhtruckrepairss.netlify.app").replace(/\/+$/, "");

export const BUSINESS_INFO = {
  name: "Singh Truck & Trailer Repair",
  legalName: "Singh Truck & Trailer Repair",
  phoneDisplay: "469-929-4007",
  email: "singhtrucksrepair@gmail.com",
  serviceBase: "Parker, Texas 75002",
  serviceRadiusMiles: 30,
  coverageLabel: "30-mile radius of Parker, TX",
  phoneRaw: "+14699294007",
  smsRaw: "+14699294007",
  domain: new URL(siteUrl).hostname,
  url: siteUrl,
  operatingHours: "24/7 Roadside Assistance (Subject to Confirmation)",
  businessModel: "Mobile Roadside Assistance & On-Location Commercial Repair",
  businessType: "Mobile Heavy-Duty Commercial Vehicle Repair",
  primarySlogan: "Keeping Your Truck on the Road",
  secondarySlogan: "Heavy-Duty Repairs. Wherever You Need Us.",
  targetMarket: "Parker, TX and nearby North Texas communities within a 30-mile radius",
  introText: "Singh Truck & Trailer Repair specializes in mobile roadside assistance and heavy-duty truck and trailer repairs. We serve truck drivers, owner-operators, and commercial fleets with tire services, brake repairs, air system repairs, electrical repairs, and emergency breakdown assistance. Our goal is to provide dependable mobile repair services, minimize vehicle downtime, and help customers get back on the road safely."
};

export const CONFIRMED_SERVICES: ServiceCategory[] = [
  {
    id: "tire-services",
    title: "Commercial Tire Services",
    shortDesc: "Fast roadside tire replacement, new and used commercial tires, and complete heavy-duty truck and trailer tire assistance.",
    iconName: "Disc",
    image: "/service-photos/tire.webp",
    items: [
      "New commercial truck tires",
      "Used commercial truck tires",
      "Roadside tire replacement",
      "Heavy-duty truck tire services",
      "Trailer tire services"
    ],
    symptoms: [
      "Tire blowout or sudden rapid depressurization",
      "Tread separation or sidewall damage",
      "Punctures, cuts, or bead seating failures",
      "Trailer tire rim bead dislodgement on highway"
    ]
  },
  {
    id: "brake-system-repairs",
    title: "Brake System Repairs",
    shortDesc: "Complete semi-truck and trailer brake service, chamber replacements, brake drum repairs, and system diagnosis.",
    iconName: "ShieldAlert",
    image: "/service-photos/brakes.webp",
    items: [
      "Truck brake repairs",
      "Trailer brake repairs",
      "Brake drum repairs and replacement",
      "Brake system service"
    ],
    symptoms: [
      "S-cam roller or brake chamber lockup",
      "Severe air pressure drop during brake application",
      "Locked trailer brakes preventing movement",
      "Overheated brake drums or smoking wheel ends"
    ]
  },
  {
    id: "air-suspension-system",
    title: "Air Suspension & Air System Repairs",
    shortDesc: "Emergency mobile air leak diagnosis, air spring & airbag replacements, air line repairs, and air dryer service.",
    iconName: "Wind",
    image: "/service-photos/air.webp",
    items: [
      "Airbag and air spring repairs",
      "Air spring replacement",
      "Air dryer repairs",
      "Air leak diagnosis",
      "Air leak repairs"
    ],
    symptoms: [
      "Air pressure warning alarm / low pressure buzzer on dash",
      "Suspension failing to inflate (truck or trailer riding on bump stops)",
      "Audible air hissing along tractor or trailer lines",
      "Air dryer blowing continuous moisture or unloader valve stuck"
    ]
  },
  {
    id: "electrical-system-repairs",
    title: "Electrical System & Jump-Starts",
    shortDesc: "Heavy-duty truck jump-starts, battery testing and roadside replacement, alternator and starter diagnosis.",
    iconName: "Zap",
    image: "/service-photos/electrical.webp",
    items: [
      "Alternator repairs and replacement",
      "Battery repairs and replacement",
      "Starter repairs",
      "Heavy-duty truck jump-start services"
    ],
    symptoms: [
      "Engine will not crank or rapid clicking starter solenoid",
      "Dead batteries after overnight shut down or cold mornings",
      "Alternator failing to charge secondary battery bank",
      "Intermittent electrical shutdown while underway"
    ]
  },
  {
    id: "mobile-roadside-assistance",
    title: "Mobile Roadside Assistance",
    shortDesc: "Mobile dispatch to safe highways, rest areas and distribution docks within 30 miles of Parker, TX, subject to availability.",
    iconName: "Truck",
    image: "/service-photos/roadside.webp",
    items: [
      "Emergency truck repair",
      "Mobile semi-truck repair",
      "Mobile trailer repair",
      "Commercial vehicle breakdown assistance",
      "On-location truck and trailer repairs"
    ],
    symptoms: [
      "Stranded on highway shoulder, off-ramp, or rest stop",
      "Trailer unable to safely clear distribution center gate",
      "Emergency DOT breakdown requiring roadside repair",
      "Equipment breakdown requiring urgent on-site mechanical repair"
    ]
  }
];

export const SERVICE_AREAS = [
  {"city":"Parker","state":"TX","region":"Collin County","majorCorridors":["FM-2514","FM-2551"]},
  {"city":"Allen","state":"TX","region":"Collin County","majorCorridors":["US-75","SH-121"]},
  {"city":"Plano","state":"TX","region":"Collin County","majorCorridors":["US-75","PGBT","DNT"]},
  {"city":"Lucas","state":"TX","region":"Collin County","majorCorridors":["FM-1378","FM-3286"]},
  {"city":"Murphy","state":"TX","region":"Collin County","majorCorridors":["FM-544","FM-2551"]},
  {"city":"Wylie","state":"TX","region":"Collin County","majorCorridors":["SH-78","FM-544"]},
  {"city":"Fairview","state":"TX","region":"Collin County","majorCorridors":["US-75","SH-5"]},
  {"city":"McKinney","state":"TX","region":"Collin County","majorCorridors":["US-75","US-380","SH-121"]},
  {"city":"Sachse","state":"TX","region":"Dallas/Collin County","majorCorridors":["SH-78","PGBT"]},
  {"city":"Richardson","state":"TX","region":"Dallas/Collin County","majorCorridors":["US-75","PGBT"]},
  {"city":"Garland","state":"TX","region":"Dallas County","majorCorridors":["I-635","SH-78","PGBT"]},
  {"city":"Rowlett","state":"TX","region":"Dallas/Rockwall County","majorCorridors":["I-30","PGBT","SH-66"]},
  {"city":"Frisco","state":"TX","region":"Collin/Denton County","majorCorridors":["DNT","SH-121","US-380"]},
  {"city":"Princeton","state":"TX","region":"Collin County","majorCorridors":["US-380"]},
  {"city":"Lavon","state":"TX","region":"Collin County","majorCorridors":["SH-78","SH-205"]},
  {"city":"Rockwall","state":"TX","region":"Rockwall County","majorCorridors":["I-30","SH-205"]},
  {"city":"Prosper","state":"TX","region":"Collin/Denton County","majorCorridors":["US-380","DNT"]},
  {"city":"Addison","state":"TX","region":"Dallas County","majorCorridors":["DNT","Belt Line Rd"]},
  {"city":"The Colony","state":"TX","region":"Denton County","majorCorridors":["SH-121"]},
  {"city":"Carrollton","state":"TX","region":"Dallas/Denton County","majorCorridors":["I-35E","PGBT"]},
  {"city":"Dallas","state":"TX","region":"Dallas County","majorCorridors":["US-75","I-635","I-30"]},
  {"city":"Mesquite","state":"TX","region":"Dallas County","majorCorridors":["I-635","I-30","US-80"]},
  {"city":"Lewisville","state":"TX","region":"Denton County","majorCorridors":["I-35E","SH-121"]},
  {"city":"Little Elm","state":"TX","region":"Denton County","majorCorridors":["FM-720","US-380"]},
  {"city":"Fate","state":"TX","region":"Rockwall County","majorCorridors":["I-30","SH-66"]}
];

export const HIGHWAY_CORRIDORS = [
  {"name":"US Highway 75","code":"US-75","description":"Commercial corridor through Allen, Plano and McKinney."},
  {"name":"State Highway 121 / Sam Rayburn Tollway","code":"SH-121","description":"Freight corridors near Allen, McKinney, Plano and Frisco."},
  {"name":"President George Bush Turnpike","code":"PGBT","description":"Eastern and northern Dallas County logistics routes."},
  {"name":"Interstate 635","code":"I-635","description":"Commercial routes through North and East Dallas County."},
  {"name":"Interstate 30","code":"I-30","description":"Eastern Dallas, Rowlett and Rockwall routes."},
  {"name":"US Highway 380","code":"US-380","description":"McKinney, Princeton and surrounding North Texas freight traffic."},
  {"name":"Dallas North Tollway","code":"DNT","description":"Plano, Frisco and nearby logistics hubs."},
  {"name":"State Highway 78","code":"SH-78","description":"Garland, Sachse, Wylie and Lavon routes."},
  {"name":"Interstate 35E","code":"I-35E","description":"Carrollton, Lewisville and Dallas segments within the radius."},
  {"name":"US Highway 80","code":"US-80","description":"Mesquite and eastern Dallas County segments within coverage."}
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you provide 24/7 roadside assistance?",
    answer: "Yes, our mobile roadside assistance units are equipped and operated to support emergency commercial truck and trailer breakdowns around the clock across our North Texas service corridors. Call us directly at 469-929-4007 for real-time dispatch availability."
  },
  {
    id: "faq-2",
    question: "Do you repair heavy-duty semi-trucks?",
    answer: "Yes. We specialize specifically in heavy-duty commercial vehicles, Class 7 and Class 8 tractors, semi-trucks, and bobtails. Our mobile units carry the specialized heavy-duty tools, air fittings, and diagnostic equipment needed for commercial rigs."
  },
  {
    id: "faq-3",
    question: "Do you repair commercial trailers?",
    answer: "Yes, we handle roadside repairs for commercial trailers including dry vans, reefers, flatbeds, and chassis. Common trailer services include wheel end issues, trailer brake repairs, air lines, brake chamber replacement, and trailer tire replacement."
  },
  {
    id: "faq-4",
    question: "Can you come directly to my breakdown location?",
    answer: "Yes, we are a 100% mobile service. We travel directly to your breakdown location—whether you are parked safely on a highway shoulder, at a rest area, at an interstate travel plaza, or at a warehouse loading dock."
  },
  {
    id: "faq-5",
    question: "Do you offer new and used truck tires?",
    answer: "Yes, we provide both new and quality inspected used commercial truck tires to fit your budget and get your equipment rolling again quickly. We bring the tire and heavy-duty mounting equipment directly to you."
  },
  {
    id: "faq-6",
    question: "Can you repair truck air leaks?",
    answer: "Yes. Air system failures are among our primary specialties. We locate and repair air leaks on tractor and trailer lines, replace damaged air bags/springs, service air dryers, and replace faulty air valves on-site."
  },
  {
    id: "faq-7",
    question: "Do you provide heavy-duty jump-start services?",
    answer: "Yes. Commercial semi-trucks require specialized high-amperage jump-starting systems. Our service trucks are equipped with heavy-duty commercial jump-start gear to safely restart heavy diesel engines."
  },
  {
    id: "faq-8",
    question: "Do you replace truck batteries and alternators?",
    answer: "Yes. If your truck has charging system failure or bad battery cells, we diagnose the electrical issue on-site and can supply and install replacement heavy-duty commercial batteries and alternators roadside."
  },
  {
    id: "faq-9",
    question: "What areas do you service?",
    answer: "Our mobile dispatch area is a 30-mile radius centered on Parker, Texas 75002. Nearby communities include Allen, Plano, Wylie, Murphy, McKinney, Richardson, Garland, Frisco and parts of Dallas. Coverage depends on the exact breakdown location and technician availability; call or text to confirm before dispatch."
  },
  {
    id: "faq-10",
    question: "How do I request roadside assistance?",
    answer: "Call or text 469-929-4007 for immediate assistance. You can also submit the online roadside request form with your location and repair details. To change an existing request, contact dispatch with your reference ID."
  },
  {
    id: "faq-11",
    question: "How much does mobile truck repair cost?",
    answer: "Costs vary depending on the type of repair, required commercial parts (such as new tire vs. used tire, alternator, brake chamber, etc.), and breakdown location. Please call 469-929-4007 with your vehicle and issue details for an upfront, accurate estimate."
  },
  {
    id: "faq-12",
    question: "Do you provide services for commercial fleets?",
    answer: "Yes. We work closely with owner-operators, freight carriers, logistics companies, and fleet dispatchers to minimize downtime and keep driver routes on schedule. Check our Fleet Services page or contact us to discuss roadside fleet support."
  },
  {
    id: "faq-13",
    question: "What information should I provide when requesting service?",
    answer: "Please have your exact location (highway, mile marker, cross street, or travel stop), truck and trailer make/model, unit number, description of symptoms (e.g., flat steer tire, locked trailer brake, low air buzzer), and a phone number where the technician can reach you directly."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Commercial Trailer Brake System",
    category: "Brake repairs",
    image: "/service-photos/brakes.webp",
    description: "Illustrative photograph of a heavy-duty trailer brake inspection."
  },
  {
    id: "gal-2",
    title: "Commercial Truck Tire Service",
    category: "Tire replacement",
    image: "/service-photos/tire.webp",
    description: "Illustrative photograph of a technician working on a commercial truck wheel."
  },
  {
    id: "gal-3",
    title: "Air Spring & Suspension Inspection",
    category: "Air system repairs",
    image: "/service-photos/air.webp",
    description: "Illustrative photograph of a technician inspecting an air spring."
  },
  {
    id: "gal-4",
    title: "Heavy-Duty Electrical Diagnostics",
    category: "Roadside repairs",
    image: "/service-photos/electrical.webp",
    description: "Illustrative photograph of commercial truck battery testing."
  },
  {
    id: "gal-5",
    title: "Mobile Roadside Assistance",
    category: "Mobile service vehicles",
    image: "/service-photos/roadside.webp",
    description: "Illustrative photograph of a mobile service vehicle assisting a semi-truck."
  },
  {
    id: "gal-6",
    title: "Commercial Trailer Wheel End Inspection",
    category: "Truck and trailer repairs",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1000&q=80",
    description: "Roadside brake drum and slack adjuster evaluation to safely release locked trailer wheels."
  },
  {
    id: "gal-7",
    title: "Heavy-Duty Diagnostic & Pneumatic Equipment",
    category: "Tools and equipment",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    description: "Specialized torque multipliers, 1-inch pneumatic impact wrenches, and high-pressure hose repair kits."
  }
];

export const SERVICE_OPTIONS = [
  ...CONFIRMED_SERVICES.map(service => service.title),
  "Flat or damaged tire",
  "Brake issue",
  "Air leak",
  "Airbag issue",
  "Air dryer issue",
  "Battery issue",
  "Alternator issue",
  "Starter issue",
  "Jump-start",
  "Other"
];
