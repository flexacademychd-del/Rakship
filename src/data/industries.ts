export interface Industry {
  id: string;
  name: string;
  icon: string;
  tagline: string;
  image: string;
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
    image: "/images/rak-uns-cargo-1.jpg",
    description:
      "Certified deck and engine officers for ULCVs and regional feeders — ensuring schedule-critical crew changes around liner rotations.",
    services: [
      "Crew Management & Deployment",
      "Technical Ship Management",
      "Vessel Inspection & Vetting",
    ],
    vesselTypes: ["ULCV (18,000+ TEU)", "Post-Panamax", "Panamax", "Feeder Vessels"],
    accentColor: "sky",
  },
  {
    id: "oil-product-tankers",
    name: "Oil & Product Tankers",
    icon: "Droplets",
    tagline: "MARPOL-Compliant Tanker Operations",
    image: "/images/rak-uns-cargo-2.jpg",
    description:
      "Experienced officers and ratings for crude, product, and chemical tankers — vetted for OCIMF, CDI, and SIRE 2.0 inspections.",
    services: [
      "Crew Management & Deployment",
      "SIRE / CDI Vetting Preparation",
      "Quality & Compliance Assurance",
    ],
    vesselTypes: ["VLCC", "Suezmax", "Aframax", "MR Tanker", "Chemical Tanker"],
    accentColor: "amber",
  },
  {
    id: "bulk-carriers",
    name: "Bulk Carriers",
    icon: "Layers",
    tagline: "Dry Bulk from Handysize to Capesize",
    image: "/images/rak-bulker-ganga.jpg",
    description:
      "Bulker crews experienced in grab discharge, hold cleaning, and charter-party cargo care across all bulk vessel classes.",
    services: [
      "Crew Management & Deployment",
      "Planned Maintenance Systems",
      "Technical Ship Management",
    ],
    vesselTypes: ["Capesize", "Panamax", "Supramax", "Ultramax", "Handysize"],
    accentColor: "orange",
  },
  {
    id: "lng-carriers",
    name: "LNG Carriers",
    icon: "Flame",
    tagline: "SIGTTO-Standard Gas Operations",
    image: "/images/rak-lng-shahamah.jpg",
    description:
      "LNG-qualified officers experienced on membrane and moss carriers, BOG systems, and IGC Code compliance.",
    services: [
      "Gas Crew Management",
      "SIGTTO Compliance",
      "Crew Training & Upskilling",
    ],
    vesselTypes: ["Q-Flex LNG", "Q-Max LNG", "FSRU", "LNGC (Membrane)"],
    accentColor: "cyan",
  },
  {
    id: "lpg-carriers",
    name: "LPG Carriers",
    icon: "Wind",
    tagline: "Pressurized & Refrigerated Gas Expertise",
    image: "/images/rak-lng-exemplar.jpg",
    description:
      "Officers with advanced gas endorsements for pressurized, semi-refrigerated, and VLGC petrochemical trades.",
    services: [
      "Gas Crew Management",
      "Technical Ship Management",
      "Quality & Compliance Assurance",
    ],
    vesselTypes: ["VLGC", "LGC", "MGC", "Semi-Refrigerated"],
    accentColor: "violet",
  },
  {
    id: "offshore-support-vessels",
    name: "Offshore Support Vessels",
    icon: "Anchor",
    tagline: "PSV, AHTS & DP-Certified Operations",
    image: "/images/rak-offshore-osv.jpg",
    description:
      "DP-certified officers and OPITO-vetted offshore crews for AHTS, PSV, and subsea construction vessels.",
    services: [
      "DP Personnel Supply",
      "Offshore Project Crewing",
      "Technical Ship Management",
    ],
    vesselTypes: ["AHTS", "PSV", "MPSV", "DSV", "Pipe-Lay Barge"],
    accentColor: "teal",
  },
  {
    id: "cruise-passenger-vessels",
    name: "Cruise & Passenger Vessels",
    icon: "Users",
    tagline: "Marine & Hospitality Crew",
    image: "/images/rak-cruise-harbour.jpg",
    description:
      "STCW-certified marine officers and five-star hotel, culinary, and guest-service crew for passenger fleets.",
    services: [
      "Marine Crew Management",
      "Hotel Staff Recruitment",
      "STCW & Hospitality Training",
    ],
    vesselTypes: ["Ocean Cruise", "River Cruise", "Ro-Pax Ferry", "Expedition Ship"],
    accentColor: "rose",
  },
  {
    id: "research-survey-vessels",
    name: "Research & Survey Vessels",
    icon: "Radar",
    tagline: "Scientific & Survey Support",
    image: "/images/rak-osv-saltfjord.jpg",
    description:
      "DP officers and specialized deck crew experienced in hydrographic, seismic, and ROV survey campaigns.",
    services: [
      "DP Personnel Supply",
      "Project-Based Crewing",
      "Technical Ship Management",
    ],
    vesselTypes: ["Research Vessel", "Survey Vessel", "Cable Layer", "ROV Support"],
    accentColor: "indigo",
  },
  {
    id: "navy-support-vessels",
    name: "Navy Support Vessels",
    icon: "Shield",
    tagline: "Government & Auxiliary Manning",
    image: "/images/rak-port-cranes.jpg",
    description:
      "Background-verified maritime crew for auxiliary support, coast guard, and replenishment vessels.",
    services: [
      "Government Crew Manning",
      "Security Vetting & Clearances",
      "Quality & Compliance Assurance",
    ],
    vesselTypes: ["Auxiliary Vessel", "Coast Guard Support", "Replenishment Ship"],
    accentColor: "slate",
  },
];
