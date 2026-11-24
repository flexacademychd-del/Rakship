export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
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
    rating: 5,
    content:
      "We had an unexpected Chief Engineer sign-off in Fujairah and needed an immediate replacement before the vessel's next charter commitment. RAK Ship Management provided three verified candidates within 48 hours, and our joiner was onboard in under a week with Liberia CRA completed. That is the difference between off-hire and keeping your schedule.",
    vesselContext: "64,000 DWT Ultramax Bulker",
    type: "shipowner",
  },
  {
    id: "t-2",
    name: "Elena Marković",
    role: "Crewing Superintendent",
    company: "Adriatic Tanker Management",
    rating: 5,
    content:
      "What sets RAK Ship Management apart is absolute transparency. If a specific specialist rank is genuinely scarce, they give us an honest mobilization date rather than promising impossible turnarounds. After three years and four chemical tankers under their crew management, we have recorded zero PSC crewing deficiencies.",
    vesselContext: "Chemical / Product Tankers (IMO II)",
    type: "shipowner",
  },
  {
    id: "t-3",
    name: "Ahmed Al-Rashid",
    role: "Offshore Logistics Manager",
    company: "Gulf Marine & Subsea Services",
    rating: 5,
    content:
      "Offshore mobilization windows in the Arabian Gulf are unforgiving. RAK Ship Management understood our client's rigorous vetting matrix (Aramco / IMCA), screened specifically against it, and mobilized DP2 operators within six days with valid BOSIET and OPITO certifications.",
    vesselContext: "DP2 Anchor Handling Tug Supply (AHTS)",
    type: "shipowner",
  },
  {
    id: "t-4",
    name: "Capt. Vikram Singh",
    role: "Master Mariner",
    company: "Container Fleet",
    rating: 5,
    content:
      "I have sailed with four crewing agencies across my 19 years at sea. RAK Ship Management is the first agency where my family allotment arrived on the exact same date every single month without fail, and where the office team actually picked up the phone during a family emergency. I am on my fourth contract with them.",
    vesselContext: "5,000 TEU Container Carrier",
    type: "seafarer",
  },
  {
    id: "t-5",
    name: "Lars Pedersen",
    role: "Technical Superintendent",
    company: "Nordic Bulk Chartering",
    rating: 5,
    content:
      "We transitioned technical oversight of two Handysize vessels to RAK Ship Management. The dry-docking they supervised in Zhoushan came in under the tendered estimate with an exhaustive photographic closing report that pleased our underwriters. Their monthly reporting has been clockwork.",
    vesselContext: "38,000 DWT Handysize Bulker",
    type: "shipowner",
  },
  {
    id: "t-6",
    name: "Sandeep Kumar",
    role: "Chief Engineer",
    company: "Gas Carrier Fleet",
    rating: 5,
    content:
      "When I applied for an LNG berth, they candidly assessed my DFDE experience and guided me on which advanced simulator course to complete first. Two contracts later, I secured the position I wanted. No other agency offers that level of professional guidance with zero placement fees.",
    vesselContext: "174,000 cbm LNG Carrier",
    type: "seafarer",
  },
];
