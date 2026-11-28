export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  shortDesc: string;
  badge: string;
  icon: string;
  image: string;
  overview: string;
  deliverables: string[];
  vessels: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: ServiceFAQ[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "crew-management",
    title: "Crew Management Services",
    tagline: "End-to-End Fleet Manning & Maritime Personnel Administration",
    shortDesc:
      "Sourcing, screening, deployment and welfare of officers, engineers and ratings — managed end to end.",
    badge: "Core Specialization",
    icon: "Users",
    image: "/images/rak-wheelhouse.jpg",
    overview:
      "RAK Ship Management delivers full-breadth crew management solutions that protect vessel owners from detention, compliance lapses, and operational downtime. From initial vetting and certificate authentication to medical clearances (PEME), flag state endorsements, ticketing, and transparent family allotment payroll, we handle every stage of maritime personnel management.",
    deliverables: [
      "Rigorous pre-joining vetting including sea-time reconciliation against CDC records",
      "Authenticity verification of CoCs, GMDSS, and STCW certificates with issuing authorities",
      "Pre-Employment Medical Examinations (PEME) at company-approved maritime clinics",
      "End-to-end flight, visa (Schengen, C1/D, Transit), and port agent logistics",
      "Monthly payroll administration, timely home allotments, and MLC-compliant SEAs",
      "24/7 shore-based crew welfare and emergency response support",
    ],
    vessels: [
      "Oil & Chemical Tankers (MR, LR1, LR2, VLCC)",
      "Bulk Carriers (Capesize, Panamax, Supramax, Handysize)",
      "Container Ships (Feeder to Ultra Large Container Vessels)",
      "LNG & LPG Gas Carriers",
      "General Cargo & Multi-Purpose Vessels",
    ],
    process: [
      { step: "01", title: "Requirement Ingestion", desc: "We review rank profiles, vessel flag, trading routes, and charterer vetting matrix." },
      { step: "02", title: "Document Authentication", desc: "Credentials are cross-checked with DG Shipping, Panama, Liberia, or Marshall Islands registries." },
      { step: "03", title: "Owner Interview", desc: "Shortlisted officers are presented to your technical team for interview and final sign-off." },
      { step: "04", title: "Flag & Travel Logistics", desc: "Visas, flag state endorsements (CRA/FSE), flights, and port-agent handovers are finalized." },
      { step: "05", title: "Onboard Integration", desc: "Gangway sign-on, payroll activation, and ongoing performance monitoring throughout the voyage." },
    ],
    faqs: [
      {
        q: "How quickly can you supply crew for an urgent requirement?",
        a: "For standard ranks on common vessel types, we present verified shortlists within 24 to 72 hours. Urgent joiners can be mobilized to major hubs like Singapore, Fujairah, or Rotterdam in 5-7 days subject to visa readiness.",
      },
      {
        q: "Do you manage payroll and family allotments or only supply crew?",
        a: "We offer both. Under full crew management, we administer MLC-compliant payroll, execute guaranteed-date allotments to seafarers' families, handle deductions, and provide transparent monthly closing statements.",
      },
      {
        q: "What happens if a crew member underperforms or fails drug testing?",
        a: "Our contracts include an immediate replacement guarantee. If a seafarer is found unsuitable during the probationary window or fails vetting, we arrange a qualified replacement at no additional recruitment cost.",
      },
    ],
  },
  {
    slug: "technical-management",
    title: "Technical Ship Management",
    tagline: "Class Compliance, Planned Maintenance & Dry-Dock Supervision",
    shortDesc:
      "Planned maintenance, class compliance, budget control and dry-dock supervision by experienced superintendents.",
    badge: "Fleet Engineering",
    icon: "Wrench",
    image: "/images/rak-shipyard-drydock.jpg",
    overview:
      "Our technical superintendents—all former Chief Engineers and Master Mariners—provide hands-on engineering governance. We maintain vessel integrity, minimize off-hire periods, optimize fuel efficiency, and ensure seamless passage through Port State Control (PSC), Flag State, and vetting inspections (SIRE 2.0 / CDI / RightShip).",
    deliverables: [
      "Planned Maintenance System (PMS) implementation, tracking, and spare parts coordination",
      "Dry-docking specification preparation, tender negotiation, and on-site superintendent supervision",
      "Preparation for Class Surveys (DNV, Lloyd's Register, ABS, Bureau Veritas, ClassNK)",
      "Implementation and regular audit of ISM, ISPS, and MLC Safety Management Systems (SMS)",
      "Condition assessments, pre-purchase vessel inspections, and bunker quality monitoring",
      "Detailed monthly technical reporting with variance analysis and maintenance tracking",
    ],
    vessels: ["Handymax & Supramax Bulkers", "Product Tankers", "Offshore Support Vessels", "Container Feeders", "Tugs & Barges"],
    process: [
      { step: "01", title: "Technical Baseline Audit", desc: "Comprehensive on-site inspection of machinery, hull condition, and class survey records." },
      { step: "02", title: "PMS Optimization", desc: "Standardization of planned maintenance schedules and critical spare parts inventory." },
      { step: "03", title: "Continuous Monitoring", desc: "Daily noon report analysis, performance monitoring, and proactive repair intervention." },
      { step: "04", title: "Audit & Survey Preparation", desc: "Pre-PSC checks and class renewal management ensuring zero detentions." },
    ],
    faqs: [
      {
        q: "Can you take technical management of a single vessel?",
        a: "Yes. We work with both single-vessel independent owners and multi-vessel fleet operators, providing bespoke technical supervision tailored to your operational profile.",
      },
      {
        q: "Do you supervise dry-docking overseas?",
        a: "Yes. Our superintendents oversee dockings globally across shipyards in China, Dubai, Turkey, Singapore, and India, managing work scopes, timelines, and budget variances.",
      },
    ],
  },
  {
    slug: "cruise-vessel-placement",
    title: "Cruise Vessel Placement",
    tagline: "Maritime Hospitality, F&B, Culinary & Marine Crew for Luxury Liners",
    shortDesc:
      "Screened marine, hotel, galley and guest-service professionals for cruise lines and passenger vessels.",
    badge: "Hospitality & Marine",
    icon: "Compass",
    image: "/images/rak-cruise-harbour.jpg",
    overview:
      "Passenger vessels require personnel who combine strict maritime safety credentials with five-star guest hospitality. RAK Ship Management provides screened deck and engine officers alongside seasoned guest services, culinary, food & beverage, and housekeeping professionals trained to international cruise line standards.",
    deliverables: [
      "Hospitality crew recruitment: F&B service, sommeliers, executive chefs, culinary brigades, housekeeping",
      "Crowd Management & Crisis Management STCW training verification",
      "C1/D crew visa assistance for US itineraries and Schengen maritime transit visas",
      "Strict background screening, English language proficiency evaluation, and service etiquette checks",
      "Complete uniform sizing, grooming standards compliance, and medical fit-for-sea clearance",
    ],
    vessels: ["Ocean Cruise Liners", "Mega Luxury Yachts", "River Cruise Vessels", "Expedition Passenger Ships"],
    process: [
      { step: "01", title: "Talent Scouting", desc: "Screening from premier hotel management academies and seasoned cruise veterans." },
      { step: "02", title: "Skills Assessment", desc: "Culinary testing, beverage knowledge, and guest service simulation audits." },
      { step: "03", title: "Certification & Visas", desc: "Crowd management, Security Awareness, STCW BST, and C1/D / Schengen visas." },
      { step: "04", title: "Embarkation Logistics", desc: "Coordinated travel to embarkation home ports in Europe, the Americas, or Asia." },
    ],
    faqs: [
      {
        q: "Do you supply hotel crew as well as marine crew?",
        a: "Yes. We supply the full spectrum: bridge and engine officers, as well as hospitality management, sous chefs, bartenders, cabin stewards, and guest relations staff.",
      },
      {
        q: "Can you handle C1/D visas for US itineraries?",
        a: "Yes. We coordinate the full embassy appointment scheduling, DS-160 processing, and letter of employment documentation for US C1/D non-immigrant crew visas.",
      },
    ],
  },
  {
    slug: "marine-spare-parts",
    title: "Marine Spare Parts Supply",
    tagline: "Genuine OEM & High-Grade Replacement Spares with Worldwide Port Delivery",
    shortDesc:
      "OEM and approved marine spares sourced with traceable part numbers and delivered to your nominated port.",
    badge: "Global Logistics",
    icon: "Boxes",
    image: "/images/rak-propeller-spares.jpg",
    overview:
      "Unplanned machinery failure at sea leads to crippling charter penalties and off-hire losses. RAK Ship Management supplies genuine OEM and certified replacement spare parts for marine engines, auxiliary machinery, purifiers, pumps, and deck equipment, dispatched directly to port agents at any global anchorage or berth.",
    deliverables: [
      "Main and auxiliary engine spares (MAN B&W, Wärtsilä, Yanmar, Daihatsu, Caterpillar, Cummins)",
      "Pumps, purifiers, heat exchangers, oily water separators (Alfa Laval, Westfalia)",
      "Compressors, turbochargers, marine valves, and automation components",
      "Class-certified materials with test certificates, mill certificates, and OEM warranties",
      "Emergency air-freight and customs clearance for hot-shot critical deliveries",
    ],
    vessels: ["All Commercial & Offshore Vessels", "Tankers", "Bulk Carriers", "Tugs & Barges"],
    process: [
      { step: "01", title: "Inquiry Specification", desc: "You provide part numbers, drawing plate references, and engine serial numbers." },
      { step: "02", title: "Competitive Sourcing", desc: "We query authorized OEM manufacturers and certified stockists for best pricing and lead time." },
      { step: "03", title: "Dispatch & Tracking", desc: "Consolidated freight dispatched with customs documentation directly to your handling agent." },
      { step: "04", title: "Delivery Confirmation", desc: "Proof of delivery onboard signed by the Chief Engineer." },
    ],
    faqs: [
      {
        q: "Do you supply genuine OEM parts or equivalents?",
        a: "We supply genuine OEM parts as primary standard, and high-grade class-approved equivalents when requested by owners to optimize maintenance budgets.",
      },
      {
        q: "How fast can spares reach a vessel in an emergency?",
        a: "Critical components can be dispatched via hot-shot air courier within 24-48 hours to major hubs including Singapore, Rotterdam, Dubai, and Houston.",
      },
    ],
  },
  {
    slug: "flag-documentation",
    title: "Flag State Documentation",
    tagline: "Endorsements, Seaman's Books, and CRA Processing for Global Maritime Flags",
    shortDesc:
      "Flag state endorsements, seaman books, visas and statutory documentation processed rapidly.",
    badge: "Regulatory Desk",
    icon: "FileCheck",
    image: "/images/rak-tanker-rotterdam.jpg",
    overview:
      "Navigating the bureaucratic requirements of open registries can hold up crew sign-on and risk Port State Control detentions. RAK Ship Management operates dedicated liaisons with major maritime flag administrations, securing Certificates of Receipt of Application (CRA) within 24 hours and formal flag endorsements on accelerated timelines.",
    deliverables: [
      "Flag state officer endorsements (CoE / FSE) and ratings books",
      "Authorized processing for Panama, Liberia, Marshall Islands, Bahamas, Cyprus, Malta, Honduras, Palau",
      "Fast-track CRA (Certificate of Receipt of Application) issuance to permit immediate vessel sign-on",
      "Continuous monitoring of certificate expirations and timely renewal notices",
      "Civil Liability Convention (CLC), Bunker Convention, and Wreck Removal certification processing",
    ],
    vessels: ["All Flagged Vessels", "Panama", "Liberia", "Marshall Islands", "Bahamas", "Malta"],
    process: [
      { step: "01", title: "Document Review", desc: "Inspection of seafarer national CoC, basic STCW courses, and PEME medicals." },
      { step: "02", title: "Application Submission", desc: "Lodging formal application directly with the respective flag administration portal." },
      { step: "03", title: "CRA Issuance", desc: "Receipt of CRA (3-month temporary validity) within 24-48 hours allowing immediate embarkation." },
      { step: "04", title: "Hardcopy Delivery", desc: "Permanent endorsement booklets dispatched via DHL to vessel or company address." },
    ],
    faqs: [
      {
        q: "Which flag states do you process endorsements for?",
        a: "We actively process for Panama, Liberia, Marshall Islands, Bahamas, Malta, Cyprus, St. Vincent, Palau, and Belize registries.",
      },
      {
        q: "How long does a flag endorsement take?",
        a: "A CRA (which legally permits boarding) is typically obtained within 24-48 hours. Hardcopy permanent endorsement books take 2 to 4 weeks depending on the flag state.",
      },
    ],
  },
  {
    slug: "offshore-crew-supply",
    title: "Offshore Crew Supply",
    tagline: "Dynamic Positioning Operators, Rig Crew & Oil-Major Vetted Personnel",
    shortDesc:
      "DP operators, OSV marine crew, riggers and project personnel for offshore support and survey operations.",
    badge: "Offshore Energy",
    icon: "ShieldAlert",
    image: "/images/rak-offshore-osv.jpg",
    overview:
      "The offshore energy sector demands zero-compromise safety cultures and personnel capable of clearing oil-major matrix vetting (IMCA, Shell, Chevron, Aramco, ONGC). RAK Ship Management maintains an elite roster of Dynamic Positioning (DP) operators, offshore engineers, crane operators, and rigging crew ready for rapid mobilization.",
    deliverables: [
      "Dynamic Positioning Operators (DPO Unlimited / Maintenance DP) certified via Nautical Institute",
      "Riggers, Roustabouts, Bosuns, Crane Operators (Stage 3), and Derrickmen",
      "BOSIET (OPITO certified), HUET, CA-EBS, and H2S safety credential verification",
      "Strict adherence to IMCA crew matrix guidelines and client vetting protocols",
      "Project-duration and rotation-based contracts (4wks on / 4wks off, 6wks on / 6wks off)",
    ],
    vessels: [
      "Platform Supply Vessels (PSV / OSV)",
      "Anchor Handling Tug Supply (AHTS)",
      "Dive Support Vessels (DSV)",
      "Pipelay & Cable Lay Vessels",
      "Jack-Up & Semi-Submersible Rigs",
    ],
    process: [
      { step: "01", title: "Matrix Screening", desc: "Benchmarking DP hours, vessel tonnage, and specific charterer matrices (IMCA/OGP)." },
      { step: "02", title: "OPITO Verification", desc: "Direct check of BOSIET, HUET, and medical certificates via the Vantage database." },
      { step: "03", title: "Client Approval", desc: "Presentation of offshore CV format and matrix summary for oil-major clearance." },
      { step: "04", title: "Mobilization", desc: "Helicopter induction, offshore transit, and gangway arrival at offshore installations." },
    ],
    faqs: [
      {
        q: "Can you mobilize offshore crew at short notice?",
        a: "Yes. We maintain a pool of vetted offshore officers with current BOSIET and valid medicals who can mobilize within 48 to 96 hours for urgent projects.",
      },
      {
        q: "Do your DP operators hold Nautical Institute certificates?",
        a: "Yes. All our Dynamic Positioning Operators hold NI-accredited DP Unlimited or DP Maintenance certificates with authenticated logbooks.",
      },
    ],
  },
  {
    slug: "merchant-navy-recruitment",
    title: "Merchant Navy Recruitment",
    tagline: "Cadetship Programs to Master Mariner Placements on Global Trading Routes",
    shortDesc:
      "Merit-based placement for merchant navy professionals — from cadets to senior officers with zero fee.",
    badge: "Seafarer Careers",
    icon: "Anchor",
    image: "/images/rak-bridge-radar.jpg",
    overview:
      "We connect certified Indian and international seafarers with reputable global shipowners who offer timely remuneration, safe working conditions, modern tonnage, and clear career progression. Operating strictly under MLC 2006 Regulation 1.4, seafarers never pay a single rupee for job placement.",
    deliverables: [
      "Career placement across ranks from Trainee Cadets to Captains and Chief Engineers",
      "Zero recruitment fee guarantee in accordance with MLC 2006 and DG Shipping regulations",
      "Briefing on vessel particulars, machinery type, trading areas, and owner expectations before sign-on",
      "Assistance with contract documentation, DG Shipping profiling, and travel coordination",
      "Continuous sea-time accumulation and upgrade mentoring for competency exams",
    ],
    vessels: ["Chemical Tankers", "Crude Oil Tankers", "Bulk Carriers", "Container Fleets", "Gas Carriers"],
    process: [
      { step: "01", title: "Application & Profile", desc: "Seafarer registers via our online careers portal with CDC and sea-time summary." },
      { step: "02", title: "Technical Evaluation", desc: "Interview with our marine superintendent assessing rank competence and safety acumen." },
      { step: "03", title: "Vessel Nomination", desc: "Matching candidate profile with owner vacancies on matching vessel type." },
      { step: "04", title: "Joining Formalities", desc: "Contract issuance, medicals, visa processing, and deployment to the vessel." },
    ],
    faqs: [
      {
        q: "Do seafarers pay any fee for placement at RAK Ship Management?",
        a: "Absolutely not. Charging seafarers for recruitment or placement is illegal under MLC 2006. Our services are compensated solely by the shipowner. Never pay anyone claiming to represent RAK Ship Management.",
      },
      {
        q: "I am a fresh cadet with CDC and basic STCW courses. Can you place me?",
        a: "We periodically onboard deck and engine cadets for owners running structured cadet sponsorship programs. Check our Careers page for active cadet intake cycles.",
      },
    ],
  },
  {
    slug: "crew-documentation",
    title: "Crew Documentation & Visas",
    tagline: "Seafarer Employment Agreements, Flag Sign-Ons & International Transit Visas",
    shortDesc:
      "Certificate verification, medicals, contracts and joining formalities managed as one tracked workflow.",
    badge: "Compliance Management",
    icon: "ClipboardCheck",
    image: "/images/rak-port-cranes.jpg",
    overview:
      "Administrative errors in maritime documentation cause immediate vessel delays and heavy fines during Port State Control inspections. RAK Ship Management ensures that every document in the crew file—from SEA contracts and INDoS profiles to transit visas and medicals—is 100% compliant and cross-checked.",
    deliverables: [
      "BIMCO / MLC 2006 compliant Seafarer Employment Agreements (SEA) preparation",
      "INDoS and DG Shipping e-Governance profile reconciliation and updates",
      "US C1/D, Schengen Maritime Visa, UK Transit, and Australian MCV visa applications",
      "Yellow fever, cholera, and COVID-19 international vaccination booklet tracking",
      "Pre-departure document auditing ensuring zero port-state deficiency on arrival",
    ],
    vessels: ["All Ocean-Going Vessels", "Coastal Fleets", "Offshore Units"],
    process: [
      { step: "01", title: "Checklist Audit", desc: "Reviewing all candidate certificates against vessel flag state requirements." },
      { step: "02", title: "Visa Processing", desc: "Securing transit and maritime crew visas with relevant embassies." },
      { step: "03", title: "Contract Finalization", desc: "Issuing bilingual SEAs outlining transparent wage breakdowns and insurance terms." },
      { step: "04", title: "Pre-Joining Briefing", desc: "Handover of physical documentation dossier to the seafarer prior to flight departure." },
    ],
    faqs: [
      {
        q: "Can documentation services be contracted separately from crew recruitment?",
        a: "Yes. Many shipowners utilize our documentation and visa desk to process flag state endorsements and visas for their existing in-house crew complement.",
      },
      {
        q: "How do you prevent expired certificates from boarding a vessel?",
        a: "Our digital tracking software flags any document expiring within 6 months of the proposed contract tenure, preventing candidates from joining without pre-renewed papers.",
      },
    ],
  },
];
