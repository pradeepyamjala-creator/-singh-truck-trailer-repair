import { ServiceCategory, FAQItem, GalleryItem } from '@/types';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://singhtruckrepairss.netlify.app").replace(/\/+$/, "");

export const BUSINESS_INFO = {
  name: "Singh Truck & Trailer Repair",
  legalName: "Singh Truck & Trailer Repair",
  phoneDisplay: "469-929-4007",
  phoneRaw: "+14699294007",
  smsRaw: "+14699294007",
  domain: new URL(siteUrl).hostname,
  url: siteUrl,
  operatingHours: "24/7 Roadside Assistance (Subject to Confirmation)",
  businessModel: "Mobile Roadside Assistance & On-Location Commercial Repair",
  businessType: "Mobile Heavy-Duty Commercial Vehicle Repair",
  primarySlogan: "Keeping Your Truck on the Road",
  secondarySlogan: "Heavy-Duty Repairs. Wherever You Need Us.",
  targetMarket: "Dallas–Fort Worth & Surrounding North Texas Corridors",
  introText: "Singh Truck & Trailer Repair specializes in mobile roadside assistance and heavy-duty truck and trailer repairs. We serve truck drivers, owner-operators, and commercial fleets with tire services, brake repairs, air system repairs, electrical repairs, and emergency breakdown assistance. Our goal is to provide dependable mobile repair services, minimize vehicle downtime, and help customers get back on the road safely."
};

export const CONFIRMED_SERVICES: ServiceCategory[] = [
  {
    id: "tire-services",
    title: "Commercial Tire Services",
    shortDesc: "Fast roadside tire replacement, new and used commercial tires, and complete heavy-duty truck and trailer tire assistance.",
    iconName: "Disc",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80",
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
    shortDesc: "Rapid dispatch to highways, rest areas, and distribution docks across North Texas for commercial semi-trucks & trailers.",
    iconName: "Truck",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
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
  { city: "Dallas", state: "TX", region: "Dallas County", majorCorridors: ["I-35E", "I-30", "I-45", "I-20", "Loop 12"] },
  { city: "Fort Worth", state: "TX", region: "Tarrant County", majorCorridors: ["I-35W", "I-30", "I-820", "US-287"] },
  { city: "Denton", state: "TX", region: "Denton County", majorCorridors: ["I-35", "I-35E", "I-35W", "US-380"] },
  { city: "Irving", state: "TX", region: "Dallas County", majorCorridors: ["SH-183", "SH-114", "Loop 12", "I-635"] },
  { city: "Arlington", state: "TX", region: "Tarrant County", majorCorridors: ["I-30", "I-20", "SH-360"] },
  { city: "Grand Prairie", state: "TX", region: "Dallas/Tarrant", majorCorridors: ["I-30", "I-20", "SH-161"] },
  { city: "Lewisville", state: "TX", region: "Denton County", majorCorridors: ["I-35E", "SH-121"] },
  { city: "Carrollton", state: "TX", region: "Dallas/Denton", majorCorridors: ["I-35E", "President George Bush Turnpike"] },
  { city: "Farmers Branch", state: "TX", region: "Dallas County", majorCorridors: ["I-35E", "I-635"] },
  { city: "Grapevine", state: "TX", region: "Tarrant County", majorCorridors: ["SH-114", "SH-121", "SH-26"] },
  { city: "Coppell", state: "TX", region: "Dallas County", majorCorridors: ["SH-121", "I-635", "Belt Line Rd"] },
  { city: "Frisco", state: "TX", region: "Collin/Denton", majorCorridors: ["DNT", "US-380", "SH-121"] },
  { city: "Plano", state: "TX", region: "Collin County", majorCorridors: ["US-75", "US-380", "PGBT"] },
  { city: "McKinney", state: "TX", region: "Collin County", majorCorridors: ["US-75", "US-380", "SH-121"] },
  { city: "Richardson", state: "TX", region: "Dallas/Collin", majorCorridors: ["US-75", "PGBT"] },
  { city: "Garland", state: "TX", region: "Dallas County", majorCorridors: ["I-635", "SH-78"] },
  { city: "Mesquite", state: "TX", region: "Dallas County", majorCorridors: ["I-635", "I-30", "I-20", "US-80"] },
  { city: "Hutchins", state: "TX", region: "Dallas County", majorCorridors: ["I-45", "I-20", "Wintergreen Rd Logistics"] },
  { city: "Wilmer", state: "TX", region: "Dallas County", majorCorridors: ["I-45", "Logistics Hub Corridors"] },
  { city: "Lancaster", state: "TX", region: "Dallas County", majorCorridors: ["I-35E", "I-20"] }
];

export const HIGHWAY_CORRIDORS = [
  { name: "Interstate 35", code: "I-35", description: "Primary NAFTA freight trunk connecting North Texas north to Oklahoma." },
  { name: "Interstate 35E", code: "I-35E", description: "Major commercial truck route through Denton, Carrollton, Dallas, and south DFW." },
  { name: "Interstate 35W", code: "I-35W", description: "Freight artery serving Fort Worth, Alliance freight logistics hub, and Denton." },
  { name: "Interstate 20", code: "I-20", description: "Major east-west interstate spanning Arlington, Grand Prairie, Dallas, and southern distribution hubs." },
  { name: "Interstate 30", code: "I-30", description: "Crucial commercial corridor connecting Fort Worth, Arlington, Dallas, and Mesquite." },
  { name: "Interstate 45", code: "I-45", description: "Key shipping corridor south toward Houston, serving major logistics centers in Hutchins and Wilmer." },
  { name: "Interstate 635", code: "I-635 (LBJ)", description: "Heavy commercial loop across northern and eastern Dallas County." },
  { name: "Interstate 820", code: "I-820", description: "High-volume loop connecting Fort Worth warehousing and regional logistics lanes." },
  { name: "US Highway 75", code: "US-75", description: "North-south corridor through Richardson, Plano, Allen, and McKinney." },
  { name: "US Highway 380", code: "US-380", description: "Heavy cross-county route spanning Denton, Frisco, and McKinney." }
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
    answer: "We cover the broader Dallas–Fort Worth metroplex and surrounding North Texas highway corridors, including Dallas, Fort Worth, Denton, Irving, Arlington, Grand Prairie, Lewisville, Hutchins, Wilmer, and surrounding logistics hubs along I-35, I-20, I-30, and I-45. If you are outside these areas, please call us to check availability."
  },
  {
    id: "faq-10",
    question: "How do I request roadside assistance?",
    answer: "For immediate emergency response, call 469-929-4007 right away. You can also submit an emergency request through our online roadside assistance form with your exact location coordinates or highway exit."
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
    title: "Highway Shoulder Heavy-Duty Brake Chamber Service",
    category: "Brake repairs",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    description: "On-site replacement of a locked brake chamber on a commercial semi-trailer along the I-35 corridor."
  },
  {
    id: "gal-2",
    title: "Commercial Semi-Truck Drive Axle Tire Replacement",
    category: "Tire replacement",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80",
    description: "Rapid roadside installation of a new commercial grade tire following a severe highway blowout."
  },
  {
    id: "gal-3",
    title: "Air Spring & Air Suspension Diagnostic",
    category: "Air system repairs",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80",
    description: "Tractor air suspension bag replacement restoring proper ride height and brake air pressure."
  },
  {
    id: "gal-4",
    title: "Heavy-Duty Class 8 Truck Jump-Start & Charging Test",
    category: "Roadside repairs",
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=1000&q=80",
    description: "High-amperage roadside jump start and alternator diagnostics on a stranded freight carrier."
  },
  {
    id: "gal-5",
    title: "Mobile Service Vehicle Prepared for Emergency Dispatch",
    category: "Mobile service vehicles",
    image: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1000&q=80",
    description: "Fully equipped mobile unit loaded with commercial pneumatic tools, air lines, and high-volume air compressors."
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
