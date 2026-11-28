export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  avatar: string;
  rating: number;
  content: string;
  vesselContext: string;
  type: "shipowner" | "seafarer";
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Capt. Rajesh Menon",
    role: "Fleet Operations Director",
    company: "Trans-Pacific Bulk Lines Pte Ltd",
    location: "Singapore",
    avatar: "/images/rak-bulker-ganga.jpg",
    rating: 5,
    content:
      "We had an unexpected Chief Engineer sign-off in Fujairah and needed an immediate replacement. RAK Ship Management provided three verified candidates within 48 hours, and our joiner was onboard inside a week with Liberia CRA completed.",
    vesselContext: "64,000 DWT Ultramax Bulker",
    type: "shipowner",
  },
  {
    id: "t-2",
    name: "Elena Marković",
    role: "Crewing Superintendent",
    company: "Adriatic Tanker Management",
    location: "Croatia",
    avatar: "/images/rak-tanker-solomon.jpg",
    rating: 5,
    content:
      "What sets RAK Ship Management apart is transparency. After three years and four chemical tankers under their crew management, we have recorded zero PSC crewing deficiencies.",
    vesselContext: "Chemical / Product Tankers (IMO II)",
    type: "shipowner",
  },
  {
    id: "t-3",
    name: "Ahmed Al-Rashid",
    role: "Offshore Logistics Manager",
    company: "Gulf Marine & Subsea Services",
    location: "Dubai, UAE",
    avatar: "/images/rak-osv-saltfjord.jpg",
    rating: 5,
    content:
      "RAK Ship Management understood our client's IMCA vetting matrix, screened specifically against it, and mobilized DP2 operators within six days with valid BOSIET and OPITO certifications.",
    vesselContext: "DP2 Anchor Handling Tug Supply (AHTS)",
    type: "shipowner",
  },
  {
    id: "t-4",
    name: "Capt. Vikram Singh",
    role: "Master Mariner",
    company: "Container Fleet",
    location: "India",
    avatar: "/images/rak-bulker-ganga.jpg",
    rating: 5,
    content:
      "RAK Ship Management is the first agency where my family allotment arrived on the exact same date every month without fail, and where the office team picked up the phone during an emergency.",
    vesselContext: "5,000 TEU Container Carrier",
    type: "seafarer",
  },
  {
    id: "t-5",
    name: "Lars Pedersen",
    role: "Technical Superintendent",
    company: "Nordic Bulk Chartering",
    location: "Norway",
    avatar: "/images/rak-tanker-solomon.jpg",
    rating: 5,
    content:
      "The dry-docking they supervised in Zhoushan came in under the tendered estimate with a complete photographic closing report that pleased our underwriters.",
    vesselContext: "38,000 DWT Handysize Bulker",
    type: "shipowner",
  },
  {
    id: "t-6",
    name: "Sandeep Kumar",
    role: "Chief Engineer",
    company: "Gas Carrier Fleet",
    location: "India",
    avatar: "/images/rak-osv-saltfjord.jpg",
    rating: 5,
    content:
      "They candidly assessed my DFDE experience and guided me on simulator courses first. Two contracts later, I secured the LNG position I wanted — with zero placement fees.",
    vesselContext: "174,000 cbm LNG Carrier",
    type: "seafarer",
  },
];
