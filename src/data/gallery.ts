export interface GalleryItem {
  id: string;
  title: string;
  category: "vessels" | "crew" | "training" | "certificates" | "offshore";
  description: string;
  image: string;
}

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All Media" },
  { id: "vessels", label: "Vessels" },
  { id: "crew", label: "Crew & Officers" },
  { id: "training", label: "Training & Simulators" },
  { id: "certificates", label: "Certificates & Audits" },
  { id: "offshore", label: "Offshore Operations" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Ultramax Bulk Carrier at Sea",
    category: "vessels",
    description: "64,000 DWT geared bulk carrier manned by RAK Ship Management deck and engine officers.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-2",
    title: "Bridge Navigation Watch",
    category: "crew",
    description: "Chief Officer and Second Officer conducting ECDIS passage planning and radar watch.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-3",
    title: "Offshore Support Vessel Dynamic Positioning",
    category: "offshore",
    description: "DP2 vessel operating offshore logistics and anchor handling in demanding weather conditions.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-4",
    title: "Engine Control Room (ECR) Overhaul",
    category: "crew",
    description: "Chief Engineer and Second Engineer monitoring automation console and generator loads.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-5",
    title: "Full Mission Bridge Simulator Training",
    category: "training",
    description: "Officers undergoing advanced ship handling and BRM (Bridge Resource Management) simulator refresher.",
    image: "https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-6",
    title: "Chemical Tanker Berthing at Terminal",
    category: "vessels",
    description: "IMO II chemical tanker approaching deepwater discharge terminal under captain command.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-7",
    title: "MLC 2006 & ISO 9001 Audit Compliance",
    category: "certificates",
    description: "Annual verification of our crewing management and seafarer recruitment processes.",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-8",
    title: "Offshore Rig Crew Mobilization",
    category: "offshore",
    description: "BOSIET-certified deck and technical personnel embarking offshore platform via basket transfer.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-9",
    title: "Container Carrier Transiting Canal",
    category: "vessels",
    description: "Modern container vessel with 100% verified crew transiting maritime chokepoints.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-10",
    title: "Safety Drills & Fire Fighting at Sea",
    category: "training",
    description: "Deck crew conducting mandatory SOLAS emergency fire drill and breathing apparatus checks.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-11",
    title: "Flag State Endorsements Documentation",
    category: "certificates",
    description: "Officer CoCs authenticated with Panama, Liberia, and Marshall Islands maritime registries.",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "g-12",
    title: "Seafarer Sign-Off & Joining at Singapore Anchorage",
    category: "crew",
    description: "Coordinated crew change launch boat transfer executed with zero flight delays.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
  },
];
