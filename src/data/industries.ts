export interface Industry {
  id: string;
  name: string;
  icon: string; // lucide-react icon name
  tagline: string;
  description: string;
  services: string[];
  vesselTypes: string[];
  accentColor: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: "container-ships",
    name: "Container Ships",
    icon: "Container",
    tagline: "Global Liner Trade Expertise",
    description:
      "RAK Ship Management delivers rigorously trained deck and engine officers for the full spectrum of container operations — from ultra-large container vessels (ULCVs) exceeding 24,000 TEU to regional feeder vessels connecting smaller ports. Our crews are proficient in automated cargo planning systems, high-density stowage protocols, and efficient port turnaround operations, enabling shipowners and operators to meet the demanding schedules of global liner services.",
    services: [
      "Crew Management & Deployment",
      "Technical Ship Management",
      "Vessel Inspection & Vetting",
      "Manning Agency Services",
    ],
    vesselTypes: ["ULCV (18,000+ TEU)", "Post-Panamax", "Panamax", "Sub-Panamax", "Feeder Vessels", "Coastal Traders"],
    accentColor: "sky",
  },
  {
    id: "oil-product-tankers",
    name: "Oil & Product Tankers",
    icon: "Droplets",
    tagline: "MARPOL-Compliant Tanker Operations",
    description:
      "Our tanker division supplies certified officers and ratings for crude oil carriers, medium-range (MR) product tankers, and chemical tankers. Every crew member is trained to the highest MARPOL standards, with rigorous cargo handling, inert gas system proficiency, and vetting preparation for OCIMF, CDI, and SIRE inspections. We maintain a standing pool of experienced tanker personnel ready for rapid deployment across global trade routes.",
    services: [
      "Crew Management & Deployment",
      "SIRE / CDI Vetting Preparation",
      "Technical Ship Management",
      "Quality & Compliance Assurance",
    ],
    vesselTypes: ["VLCC", "Suezmax", "Aframax", "MR Tanker", "Handy Tanker", "Chemical Tanker", "Product Tanker"],
    accentColor: "amber",
  },
  {
    id: "bulk-carriers",
    name: "Bulk Carriers",
    icon: "Layers",
    tagline: "Bulk Trade from Handysize to Capesize",
    description:
      "From the iron ore routes of the South Atlantic to grain shipments across the Pacific, RAK Ship Management's bulk carrier crews operate with the efficiency and safety focus the dry bulk sector demands. Our officers are experienced with self-discharging equipment, grab operations, and hold maintenance critical to maintaining cargo condition and charter-party compliance. We serve operators across all major bulk carrier size categories.",
    services: [
      "Crew Management & Deployment",
      "Planned Maintenance Systems",
      "Technical Ship Management",
      "Manning Agency Services",
    ],
    vesselTypes: ["Capesize", "Post-Panamax", "Panamax", "Supramax", "Ultramax", "Handymax", "Handysize"],
    accentColor: "orange",
  },
  {
    id: "lng-carriers",
    name: "LNG Carriers",
    icon: "Flame",
    tagline: "SIGTTO-Standard Gas Carrier Operations",
    description:
      "Liquefied natural gas operations demand the most specialized competency in the maritime industry. RAK Ship Management maintains a carefully selected pool of LNG-qualified officers with proven experience on membrane and moss-type vessels, including BOG management, reliquefaction plants, and emergency shutdown procedures. All gas crew training and certification aligns with SIGTTO guidelines and applicable IGC Code requirements, ensuring confidence for LNG asset owners and charterers.",
    services: [
      "Gas Crew Management",
      "SIGTTO Compliance",
      "Technical Ship Management",
      "Crew Training & Upskilling",
    ],
    vesselTypes: ["Q-Flex LNG", "Q-Max LNG", "Conventional LNG", "FSRU", "LNGC (Membrane)", "LNGC (Moss)"],
    accentColor: "cyan",
  },
  {
    id: "lpg-carriers",
    name: "LPG Carriers",
    icon: "Wind",
    tagline: "Pressurized & Refrigerated Gas Expertise",
    description:
      "RAK Ship Management provides experienced LPG crews for the full size range of liquefied petroleum gas carriers, from fully pressurized coasters to very large gas carriers (VLGCs). Our officers hold relevant GAS endorsements and are trained in cargo compatibility, boil-off management, and emergency response procedures for both propane and butane cargoes. We understand the exacting standards of petrochemical charterers and ensure full compliance with IGC Code requirements.",
    services: [
      "Gas Crew Management",
      "Technical Ship Management",
      "Quality & Compliance Assurance",
      "Manning Agency Services",
    ],
    vesselTypes: ["VLGC", "LGC", "MGC", "Semi-Refrigerated", "Fully Pressurized", "Fully Refrigerated"],
    accentColor: "violet",
  },
  {
    id: "offshore-support-vessels",
    name: "Offshore Support Vessels",
    icon: "Anchor",
    tagline: "PSV, AHTS & DP-Certified Operations",
    description:
      "The offshore energy sector requires personnel who combine rigorous seamanship with specialist technical competency. RAK Ship Management supplies DP-certified officers (DPO) across AHTS, PSV, construction support, and pipe-lay barges. Our offshore crew pool holds current OPITO and industry-standard offshore survival certifications. We work closely with offshore operators, drilling contractors, and E&P companies to ensure crew continuity and operational efficiency throughout field campaigns.",
    services: [
      "Crew Management & Deployment",
      "DP Personnel Supply",
      "Technical Ship Management",
      "Offshore Project Crewing",
    ],
    vesselTypes: ["AHTS", "PSV", "MPSV", "DSV", "CSOV", "OSV", "Pipe-Lay Barge", "Jack-Up Support"],
    accentColor: "teal",
  },
  {
    id: "cruise-passenger-vessels",
    name: "Cruise & Passenger Vessels",
    icon: "Users",
    tagline: "Marine & Hotel Crew for Premium Passenger Fleets",
    description:
      "Passenger ship operations call for a rare blend of STCW-certified maritime expertise and world-class hospitality service. RAK Ship Management recruits and deploys both deck/engine officers and hotel department personnel — from pursers and entertainers to cabin stewards and culinary staff — for cruise lines, ferry operators, and luxury expedition vessels. We maintain high standards in customer service training alongside mandatory safety certification, supporting operators in delivering exceptional passenger experiences.",
    services: [
      "Marine Crew Management",
      "Hotel Staff Recruitment",
      "STCW & Hospitality Training",
      "Manning Agency Services",
    ],
    vesselTypes: ["Ocean Cruise Ship", "River Cruise", "Ro-Pax Ferry", "High-Speed Ferry", "Expedition Vessel", "Mega Yacht"],
    accentColor: "rose",
  },
  {
    id: "research-survey-vessels",
    name: "Research & Survey Vessels",
    icon: "Radar",
    tagline: "Specialist Crew for Scientific & Survey Operations",
    description:
      "Scientific research and hydrographic survey programs demand crews with both maritime proficiency and an appreciation for sensitive technical operations. RAK Ship Management supplies DP-qualified officers and experienced ratings for research vessels, survey ships, and cable-lay vessels. Our personnel are familiar with working alongside scientific teams, managing deck equipment including ROVs, multibeam sonar systems, and seismic streamer handling — supporting oceanographic and energy exploration campaigns worldwide.",
    services: [
      "DP Personnel Supply",
      "Crew Management & Deployment",
      "Technical Ship Management",
      "Project-Based Crewing",
    ],
    vesselTypes: ["Research Vessel", "Survey Vessel", "Hydrographic Ship", "Cable Layer", "Seismic Vessel", "ROV Support"],
    accentColor: "indigo",
  },
  {
    id: "navy-support-vessels",
    name: "Navy Support Vessels",
    icon: "Shield",
    tagline: "Government & Defence Fleet Manning",
    description:
      "RAK Ship Management holds the experience and institutional capacity to support government-owned and defence-contracted vessels. We provide vetted, security-cleared maritime personnel for auxiliary navy ships, coast guard support vessels, and government research platforms. Our compliance infrastructure — including thorough background verification, MLC-compliant contracts, and ISO-certified management systems — meets the heightened regulatory and security requirements of government maritime contracts.",
    services: [
      "Government Crew Manning",
      "Security Vetting & Clearances",
      "Technical Ship Management",
      "Quality & Compliance Assurance",
    ],
    vesselTypes: ["Auxiliary Vessel", "Coast Guard Support", "Patrol Vessel", "Replenishment Ship", "Government Survey Ship", "Training Ship"],
    accentColor: "slate",
  },
];
