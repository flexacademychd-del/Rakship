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
    title: "Container Vessel Entering Tokyo Harbor",
    category: "vessels",
    description: "Deep-sea container ship manned by STCW-certified deck and engine officers.",
    image: "/images/rak-container-tokyo.jpg",
  },
  {
    id: "g-2",
    title: "Bridge Navigation Watch at Sea",
    category: "crew",
    description: "Bridge wing and forward view aboard a geared dry bulk carrier under passage.",
    image: "/images/rak-bulker-bridge.jpg",
  },
  {
    id: "g-3",
    title: "Offshore Supply Vessel & Rig Support",
    category: "offshore",
    description: "Anchor handling tug supply (AHTS) vessel operating offshore at dusk.",
    image: "/images/rak-offshore-osv.jpg",
  },
  {
    id: "g-4",
    title: "Marine Diesel Propulsion Machinery",
    category: "crew",
    description: "Heavy marine propulsion engine room systems maintained by certified engineers.",
    image: "/images/rak-diesel-engine.jpg",
  },
  {
    id: "g-5",
    title: "Bridge Radar & Watchkeeping Operations",
    category: "training",
    description: "Navigation radar watchkeeping and electronic plotting readiness at sea.",
    image: "/images/rak-bridge-radar.jpg",
  },
  {
    id: "g-6",
    title: "Crude & Product Tanker Fleet",
    category: "vessels",
    description: "Oil tanker vessel operating on international maritime routes at sunset.",
    image: "/images/rak-uns-cargo-2.jpg",
  },
  {
    id: "g-7",
    title: "Rotterdam Port & Terminal Operations",
    category: "certificates",
    description: "Port State Control and flag state compliance at major European hubs.",
    image: "/images/rak-tanker-rotterdam.jpg",
  },
  {
    id: "g-8",
    title: "Offshore Platform Supply Vessel",
    category: "offshore",
    description: "DP-rated offshore support vessel deployed for subsea and rig logistics.",
    image: "/images/rak-osv-saltfjord.jpg",
  },
  {
    id: "g-9",
    title: "Bremerhaven Container Terminal Aerial",
    category: "vessels",
    description: "Liner container vessels berthing at major deepwater European container terminals.",
    image: "/images/rak-terminal-bremerhaven.jpg",
  },
  {
    id: "g-10",
    title: "Shipyard Dry-Dock & Hull Inspection",
    category: "training",
    description: "Technical superintendency and dry-docking oversight at international shipyards.",
    image: "/images/rak-shipyard-drydock.jpg",
  },
  {
    id: "g-11",
    title: "LNG Gas Carrier Operations",
    category: "certificates",
    description: "Specialized LNG carrier crewed by SIGTTO-trained officers and engineers.",
    image: "/images/rak-lng-shahamah.jpg",
  },
  {
    id: "g-12",
    title: "Ocean Cruise Liner at Harbour",
    category: "crew",
    description: "Passenger cruise vessel staffed with vetted marine and hospitality personnel.",
    image: "/images/rak-cruise-harbour.jpg",
  },
];
