export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  authorRole: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "merchant-navy-career-path",
    title: "The Merchant Navy Career Path: From Cadet to Master or Chief Engineer",
    date: "May 19, 2026",
    readTime: "7 min read",
    category: "Career Guidance",
    author: "Capt. Arvind Joshi",
    authorRole: "Director of Crew Operations",
    excerpt:
      "A comprehensive walkthrough of the merchant navy rank hierarchy, required sea-time thresholds, CoC competency examinations, and realistic timeframes to reach Master or Chief Engineer.",
    content: [
      "The merchant navy is one of the world's most disciplined and merit-based global professions. Whether aspiring to command an ocean-going commercial vessel as Master or oversee complex marine propulsion plants as Chief Engineer, progression is governed by strict international standards under the STCW Convention.",
      "The Journey on the Deck Side: It begins as a Deck Cadet undergoing 12 to 18 months of mandatory sea time after pre-sea training. Cadets learn celestial navigation, bridge watchkeeping, cargo handling, and seamanship under senior officers. Passing the Second Mate (FG) Certificate of Competency examination elevates the cadet to Third Officer, followed by promotion to Second Officer (the vessel's primary navigation planner).",
      "From Watchkeeping to Command: Advancing to Chief Officer requires 18 months of sea time as a certified watchkeeping officer, followed by the Chief Mate examination. The Chief Officer is the ship's executive officer, managing deck maintenance, crew safety, and complex cargo calculations. With an additional 24 to 36 months of sea time and the Master (Foreign Going) CoC, an officer earns the ultimate authority: Captain of the ship.",
      "The Engine Side Progression: Engine Cadets / Junior Engineers complete 6 months of workshop and sea service before passing the MEO Class IV exam to become Fourth Engineer. Progression through Third Engineer and Second Engineer demands relentless technical mastery of main engines, high-voltage alternators, boilers, purifiers, and automated control consoles.",
      "Reaching Chief Engineer (MEO Class I): Chief Engineers hold sole technical accountability for millions of dollars of machinery, bunkering operations, emissions compliance, and seaworthiness. With disciplined sea time and clean vetting records, dedicated seafarers typically achieve command rank within 10 to 14 years.",
    ],
  },
  {
    slug: "mlc-2006-owner-obligations",
    title: "MLC 2006: What Shipowners Actually Have to Do",
    date: "June 24, 2026",
    readTime: "8 min read",
    category: "Maritime Compliance",
    author: "Legal & Regulatory Desk",
    authorRole: "RAK Compliance Team",
    excerpt:
      "A pragmatic compliance guide decoding the Maritime Labour Convention: mandatory employment terms, repatriation financial security, zero recruitment fee enforcement, and PSC audit preparation.",
    content: [
      "Often referred to as the 'Seafarers' Bill of Rights', the Maritime Labour Convention (MLC 2006) establishes minimum global standards for the working and living conditions of all seafarers on commercially operated vessels.",
      "For shipowners, compliance is not merely an ethical commitment; it is an unforgiving Port State Control (PSC) audit metric where non-compliance leads to immediate vessel detention and severe financial penalties.",
      "Regulation 1.4: Recruitment and Placement Discipline. Shipowners must ensure that any crewing agency they employ operates strictly in compliance with MLC standards. Crucially, seafarers must NEVER bear any recruitment fees directly or indirectly. Agencies charging seafarers for registration, medicals, or joining flights represent a severe breach that voids the vessel's Maritime Labour Certificate.",
      "Title 2: Seafarer Employment Agreements (SEA). Every crew member must hold a signed, legally binding SEA prior to boarding. The SEA must clearly stipulate wage breakdowns, basic hours, overtime formulas, paid annual leave (minimum 2.5 days per month), and repatriation terms.",
      "Financial Security & Repatriation (Amendments 2014): Vessel owners must maintain valid P&I Club certificates on board covering seafarer abandonment, unpaid wages (up to four months), essential maintenance, and repatriation expenses.",
    ],
  },
  {
    slug: "flag-state-endorsement-process",
    title: "Flag State Endorsements: How the Process Works and Why It Delays Crew Changes",
    date: "April 08, 2026",
    readTime: "6 min read",
    category: "Operations & Logistics",
    author: "Sunil Verma",
    authorRole: "Head of Flag Documentation",
    excerpt:
      "Understanding Certificates of Receipt of Application (CRA), why flag endorsements bottleneck crew changes, and proven strategies to keep sign-ons on schedule.",
    content: [
      "Every merchant vessel sails under the flag of a sovereign state—predominantly open registries such as Panama, Liberia, the Marshall Islands, Bahamas, and Malta. Under STCW Regulation I/10, an officer holding a national Certificate of Competency (e.g. from India, the UK, or the Philippines) cannot legally stand watch on a foreign-flagged vessel without an endorsement issued by that flag administration.",
      "The Role of the CRA: Because permanent endorsement booklets take 2 to 4 weeks to process and deliver physically, flag states issue a 'Certificate of Receipt of Application' (CRA). The CRA is typically valid for up to 3 months and legally authorizes the officer to perform duties on board while the hardcopy endorsement is being prepared.",
      "Where Delays Typically Occur: The most common causes of delayed sign-ons are mismatched personal details between the passport, CDC, and national CoC; missing mandatory STCW refresher certificates (BST, PSCRB, AFF); or incomplete medical certificates not signed by a flag-approved physician.",
      "How Professional Manning Agencies Prevent Bottlenecks: At RAK Ship Management, we pre-audit candidate documentation 30 days before contract expiry. By leveraging digital direct-submission APIs with flag administrations, we secure CRAs within 24 to 48 hours, eliminating costly airport layovers and missed vessel departures.",
    ],
  },
  {
    slug: "crew-retention-in-shipping",
    title: "Crew Retention: Why Seafarers Leave, and What Actually Keeps Them",
    date: "March 11, 2026",
    readTime: "5 min read",
    category: "Crew Management",
    author: "Capt. Rajesh Menon",
    authorRole: "Senior Marine Advisor",
    excerpt:
      "High crew turnover increases operating costs and risks PSC detentions. Here is why seafarers stay loyal to a fleet and how transparent management achieves a 96% retention rate.",
    content: [
      "In commercial shipping, losing seasoned officers after a single contract is costly. Every new crew member boarding an unfamiliar vessel requires time to master its specific piping diagrams, ballast management quirks, and automation idiosyncrasies.",
      "The True Drivers of Crew Turnover: While competitive wages are important, they are rarely the primary reason experienced officers jump ship. The number one grievance cited by seafarers is delayed family allotments and opaque wage deductions. When a seafarer is at sea for months, knowing their family receives money on a guaranteed date is paramount.",
      "Respectful Communication from the Shore Office: Seafarers frequently report feeling disconnected from shore management. Transparent communication regarding relief dates—giving realistic sign-off estimates rather than repeatedly extending contracts—fosters deep trust.",
      "The RAK Approach: By enforcing punctual family allotments, onboard satellite internet access, and continuous mentoring for competency upgrades, RAK Ship Management maintains an industry-leading 96% retention rate across our managed fleets.",
    ],
  },
  {
    slug: "stcw-certification-explained",
    title: "STCW Certification Explained: What Every Seafarer and Shipowner Must Know",
    date: "February 03, 2026",
    readTime: "7 min read",
    category: "Maritime Standards",
    author: "Training & Vetting Bureau",
    authorRole: "RAK Maritime Standards",
    excerpt:
      "A complete guide to the International Convention on Standards of Training, Certification and Watchkeeping for Seafarers (STCW 2010 Manila Amendments).",
    content: [
      "The STCW Convention was adopted in 1978 and substantially amended in 1995 and 2010 (the Manila Amendments). It establishes the worldwide benchmark for training, competence, and fitness for seafarers of all ranks.",
      "Basic Safety Training (BST): Every person employed on an ocean-going vessel must hold valid certification in Personal Survival Techniques (PST), Fire Prevention and Fire Fighting (FPFF), Elementary First Aid (EFA), and Personal Safety and Social Responsibilities (PSSR).",
      "Refresher Training Requirements: Under the 2010 Manila Amendments, seafarers must undergo hands-on refresher training every five years in safety and survival competencies to maintain valid sea-going credentials.",
      "Specialized Tanker & Passenger Endorsements: Officers and ratings serving on oil, chemical, and gas tankers must hold specialized advanced training in cargo operations (BTOCT, TASCO, CHEMCO, GASCO). Cruise ship personnel must hold certified Crowd Management and Crisis Management credentials.",
    ],
  },
  {
    slug: "how-to-choose-a-ship-manning-agency",
    title: "How to Choose a Ship Manning Agency: A Shipowner's Due Diligence Guide",
    date: "June 02, 2026",
    readTime: "9 min read",
    category: "Shipowner Guidance",
    author: "Commercial Operations Desk",
    authorRole: "RAK Ship Management",
    excerpt:
      "Critical checklist for shipowners vetting a crewing partner: license verification, sea-time auditing procedures, transparent fee contracts, and emergency response capabilities.",
    content: [
      "Entrusting multi-million dollar assets and hazardous cargoes to a crewing partner is one of the most critical decisions a shipowner makes. A substandard agency introduces severe legal liabilities, charterer rejections, and Port State detentions.",
      "1. Verify Licensing & MLC 2006 Certification: Always confirm that the agency holds an active Recruitment and Placement Services Licence (RPSL) issued by the national maritime authority (e.g. DG Shipping in India) and is independently audited to ISO 9001 and MLC 2006 standards.",
      "2. Audit Document Verification Protocols: Inquire how the agency authenticates candidate credentials. Do they independently verify CoCs and sea-time with issuing registries, or do they rely on submitted photocopies?",
      "3. Enforce the Zero-Fee Policy: An agency that charges seafarers for jobs will attract desperate, substandard candidates and exposes the shipowner to severe international legal sanctions under MLC Title 1.4.",
      "4. Assess Technical Marine Experience: Ensure that the crewing desks are staffed by ex-seagoing officers who understand vessel operations, engine types, and charterer vetting matrices rather than generic corporate recruiters.",
    ],
  },
];
