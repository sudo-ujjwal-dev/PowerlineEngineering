export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  regionTag: 'Mustang' | 'Pokhara';
  serviceCategory: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  isSampleRecord: boolean;
  recordNote: string;
}

export const PROJECT_LOCATIONS = ['All Locations', 'Pokhara', 'Mustang'] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mustang-ev-fast-charging',
    title: 'High-Altitude EV Fast Charging Infrastructure',
    location: 'Marpha, Mustang',
    regionTag: 'Mustang',
    serviceCategory: 'EV Charger Installation & Maintenance',
    shortDescription:
      'Dual DC fast charger mounting, three-phase armoured feeder cabling, upstream distribution panel setup, and on-site commissioning in Mustang’s mountain conditions.',
    image: '/assets/images/photo-24.webp',
    imageAlt: 'Technicians wiring dual MAXPOWER EV chargers in Marpha, Mustang',
    isSampleRecord: true,
    recordNote: 'Sample portfolio entry based on site photo — client name, date & final kW ratings pending client confirmation.',
  },
  {
    id: 'mustang-transformer-lt-panel',
    title: '200 kVA Distribution Transformer & LT Panel Setup',
    location: 'Marpha, Mustang',
    regionTag: 'Mustang',
    serviceCategory: 'Electrical Installation & Maintenance',
    shortDescription:
      'Pole-mounted 200 kVA NEEK transformer termination, HT dropout fuse assembly, heavy R-Y-B armoured cable routing, and fabricated outdoor MCCB panel installation.',
    image: '/assets/images/photo-27.webp',
    imageAlt: '200 kVA pole-mounted transformer and overhead structure in Marpha, Mustang',
    isSampleRecord: true,
    recordNote: 'Sample portfolio entry based on site photo — client name, date & technical datasheet pending client confirmation.',
  },
  {
    id: 'pokhara-dc-fast-charger',
    title: 'Commercial DC Fast Charger Installation & Servicing',
    location: 'Pokhara, Kaski',
    regionTag: 'Pokhara',
    serviceCategory: 'EV Charger Installation & Maintenance',
    shortDescription:
      'Hyper Charge DC fast charger setup and internal cabinet inspection, feeder MCCB coordination, and functional commissioning for commercial EV charging.',
    image: '/assets/images/photo-1.webp',
    imageAlt: 'Engineers working on Hyper Charge fast EV charger station',
    isSampleRecord: true,
    recordNote: 'Sample portfolio entry — exact Pokhara site address, client name & date pending client confirmation.',
  },
  {
    id: 'pokhara-lt-busbar-switchgear',
    title: 'Main LT Distribution Panel & 800A/320A MCCB Switchgear',
    location: 'Pokhara, Kaski',
    regionTag: 'Pokhara',
    serviceCategory: 'MCB, MCCB, RCCB & RCBO Installation',
    shortDescription:
      'Three-phase copper busbar assembly, main MCCB incomer termination, outgoing feeder breakers, and metering/SPD protection board installation.',
    image: '/assets/images/photo-10.webp',
    imageAlt: 'Three-phase LT panel with copper busbars and 320A MCCB switchgear',
    isSampleRecord: true,
    recordNote: 'Sample portfolio entry — client details, kVA capacity & completion date pending client confirmation.',
  },
  {
    id: 'pokhara-ups-battery-bank',
    title: 'Commercial Online UPS & Multi-Rack Battery Installation',
    location: 'Pokhara, Kaski',
    regionTag: 'Pokhara',
    serviceCategory: 'UPS, Inverter & Battery Installation',
    shortDescription:
      'Installation of commercial online UPS systems, multi-tier backup battery banks, solar PCU units, and electronic SOH/internal-resistance diagnostics.',
    image: '/assets/images/photo-22.webp',
    imageAlt: 'Commercial online UPS connected to multi-tier battery bank rack',
    isSampleRecord: true,
    recordNote: 'Sample portfolio entry — client organization, backup runtime & date pending client confirmation.',
  },
  {
    id: 'pokhara-chemical-earthing-solar',
    title: 'Chemical Earthing Pit & Rooftop Solar Servicing',
    location: 'Pokhara, Kaski',
    regionTag: 'Pokhara',
    serviceCategory: 'Chemical Earthing & Grounding',
    shortDescription:
      'Deep-bore copper-bonded chemical earthing with conductive backfill and inspection pits, alongside rooftop solar PV junction inspection and maintenance.',
    image: '/assets/images/photo-23.webp',
    imageAlt: 'Copper-bonded chemical earthing electrode inside excavated grounding pit',
    isSampleRecord: true,
    recordNote: 'Sample portfolio entry — measured earth resistance values, client name & date pending client confirmation.',
  },
];
