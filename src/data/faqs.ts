export interface FAQItem {
  id: string;
  category: "shipowners" | "seafarers" | "compliance" | "working";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "shipowners", label: "For Shipowners" },
  { id: "seafarers", label: "For Seafarers" },
  { id: "compliance", label: "Documentation & Compliance" },
  { id: "working", label: "Working With Us" },
];

export const FAQS: FAQItem[] = [
  // For Shipowners
  {
    id: "so-1",
    category: "shipowners",
    question: "What exactly does RAK Ship Management do for shipowners?",
    answer:
      "We source, screen, authenticate, and deploy qualified officers and crew for commercial fleets, bulk carriers, tankers, and offshore vessels. Beyond supply, we manage MLC-compliant payroll, P&I insurance formalities, family allotments, flight ticketing, transit visas, and 24/7 shore-based operational support for the entire contract tenure.",
  },
  {
    id: "so-2",
    category: "shipowners",
    question: "How quickly can you supply crew for an urgent vessel requirement?",
    answer:
      "For standard ranks on bulkers, tankers, and container vessels, we present verified shortlists within 24 to 72 hours. Urgent joiners can be placed on board in key hubs such as Singapore, UAE/Fujairah, or Rotterdam in 5-7 days depending on flag CRA and flight logistics.",
  },
  {
    id: "so-3",
    category: "shipowners",
    question: "Which vessel types and machinery do your crew operate?",
    answer:
      "Our crewing pool covers Crude & Product Tankers (MR/LR/Aframax/VLCC), Chemical Tankers, Bulk Carriers (Handysize to Capesize), Container Ships, LNG/LPG Carriers, Offshore Support Vessels (AHTS/PSV/DSV), and Passenger Cruise Liners. Our engineers possess extensive hands-on experience with MAN B&W, Wärtsilä, WinGD, Sulzer, and Caterpillar engines.",
  },
  {
    id: "so-4",
    category: "shipowners",
    question: "Do you work with single-vessel owners or only large fleets?",
    answer:
      "We work with both single-vessel independent owners and multinational fleet operators. Every client receives direct superintendent access, transparent fee structures, and dedicated crewing coordinators.",
  },
  {
    id: "so-5",
    category: "shipowners",
    question: "How is your fee structured for crew supply and management?",
    answer:
      "We operate on transparent, predictable models: either a fixed monthly management fee per vessel (covering recruitment, payroll administration, and shore support) or a fixed lump-sum recruitment fee for ad-hoc candidate placements. There are zero hidden agency markups on flight tickets or medicals.",
  },
  {
    id: "so-6",
    category: "shipowners",
    question: "What happens if a seafarer we accept does not perform adequately?",
    answer:
      "All crew placements are backed by our Performance Guarantee. If a candidate underperforms during their probationary period or fails charterer vetting, we provide a pre-screened replacement immediately without charging an additional recruitment fee.",
  },
  {
    id: "so-7",
    category: "shipowners",
    question: "How do you ensure our manning stays compliant with international audits?",
    answer:
      "We maintain a computerized crewing database that monitors rest hours, certificate expiries, medical validity, and flag endorsements. We strictly follow BIMCO CREWMAN contracts, MLC 2006 Title 1.4 regulations, and ISM code standards, ensuring zero crewing deficiencies during PSC or SIRE 2.0 inspections.",
  },
  {
    id: "so-8",
    category: "shipowners",
    question: "What is your crew retention rate?",
    answer:
      "Our seafarer retention rate consistently exceeds 96%. By guaranteeing on-time monthly family allotments, respectful shore communication, and structured career advancement, officers and ratings return to your fleet voyage after voyage, preserving vessel-specific knowledge.",
  },

  // For Seafarers
  {
    id: "sf-1",
    category: "seafarers",
    question: "Do seafarers have to pay any registration, processing, or placement fees?",
    answer:
      "ABSOLUTELY NOT. Under the Maritime Labour Convention (MLC 2006 Regulation 1.4) and RAK Ship Management company policy, seafarers NEVER pay a single rupee for registration, medical examinations arranged through us, visa processing, or joining tickets. Our fees are paid entirely by the shipowner. If anyone claiming to represent RAK Ship Management asks you for money, report it immediately to our vigilance desk.",
  },
  {
    id: "sf-2",
    category: "seafarers",
    question: "What documents do I need to register with RAK Ship Management?",
    answer:
      "You will need a valid Continuous Discharge Certificate (CDC / Seaman's Book), Certificate of Competency (CoC) or Watchkeeping Certificate, STCW 2010 Basic Safety Training certificates, valid passport, INDoS number, yellow fever vaccination card, and authenticated sea-service records.",
  },
  {
    id: "sf-3",
    category: "seafarers",
    question: "How are monthly wages and family allotments paid?",
    answer:
      "Wages are disbursed strictly according to your Seafarer Employment Agreement (SEA). Family allotments are wired electronically to your nominated bank account on a fixed date every month without fail, accompanied by detailed wage slips showing all allowances and deductions.",
  },
  {
    id: "sf-4",
    category: "seafarers",
    question: "I am a fresh cadet / trainee. Does RAK Ship Management recruit trainees?",
    answer:
      "Yes, we periodically recruit Deck Cadets, Engine Cadets, and Trainee Electrical Officers for shipowners operating dedicated trainee intake programs. Selections are based strictly on academic merit, DG Shipping institute records, and technical interviews.",
  },
  {
    id: "sf-5",
    category: "seafarers",
    question: "How long before joining will I know my vessel details?",
    answer:
      "Once approved by the shipowner, we provide full vessel particulars—including vessel name, IMO number, deadweight, engine type, flag, current trading route, and anticipated joining port—at least 10 to 14 days prior to your travel date.",
  },
  {
    id: "sf-6",
    category: "seafarers",
    question: "What contract tenures do you typically offer?",
    answer:
      "Senior Officers typically sail on 3 to 4-month contracts. Junior Officers, Electrical Officers, and Ratings usually sail on 6 to 9-month contracts, with offshore vessel rotations varying between 1 to 3 months depending on the project.",
  },

  // Documentation & Compliance
  {
    id: "comp-1",
    category: "compliance",
    question: "Which flag state endorsements do you process?",
    answer:
      "We process officer certificates and seaman's books for all major maritime administrations including Panama, Liberia, Marshall Islands, Bahamas, Cyprus, Malta, Honduras, Palau, and Belize.",
  },
  {
    id: "comp-2",
    category: "compliance",
    question: "How do you verify the authenticity of seafarer certificates?",
    answer:
      "Every CoC, GMDSS, and advanced STCW course certificate is authenticated directly through the online verification portal of the respective maritime administration (e.g. DG Shipping, Panama Maritime Authority, Liberian Registry). Sea time is cross-checked against official CDC stamps.",
  },
  {
    id: "comp-3",
    category: "compliance",
    question: "Can RAK Ship Management manage documentation for crew we recruit ourselves?",
    answer:
      "Yes. Our standalone Documentation Desk assists shipowners in obtaining CRAs, flag endorsements, US C1/D visas, and Schengen visas for their in-house roster of officers and ratings.",
  },

  // Working With Us
  {
    id: "ww-1",
    category: "working",
    question: "How do we start working with RAK Ship Management as a shipowner?",
    answer:
      "Simply submit your vessel requirement through our online Request Crew form, email ops@rakship.com, or reach our 24/7 duty desk via WhatsApp. We will contact you within hours with a tailored proposal, manning feasibility report, and verified candidate shortlists.",
  },
  {
    id: "ww-2",
    category: "working",
    question: "Where is RAK Ship Management registered and located?",
    answer:
      "RAK Ship Management Pvt. Ltd. is an Indian-registered maritime enterprise headquartered at 3rd Floor, City Court, Unit Nos. 7 & 8 (Half), Zirakpur, Punjab 140603, India, with operational liaisons in major global shipping corridors.",
  },
];
