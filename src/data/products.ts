export type ProductCategory =
  | 'All'
  | 'EV Chargers'
  | 'Electrical Protection Devices'
  | 'Distribution Panels'
  | 'Solar Equipment'
  | 'UPS and Inverters'
  | 'Batteries'
  | 'Earthing Equipment';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  shortDescription: string;
  image: string;
  imageAlt: string;
  placeholderNote: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'EV Chargers',
  'Electrical Protection Devices',
  'Distribution Panels',
  'Solar Equipment',
  'UPS and Inverters',
  'Batteries',
  'Earthing Equipment',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'dc-fast-ev-charger',
    name: 'Commercial DC Fast EV Chargers',
    category: 'EV Chargers',
    shortDescription:
      'Floor-mounted dual-gun and single-gun DC fast chargers suitable for highway stations, hospitality hubs, and commercial fleets. Available with full installation.',
    image: '/assets/images/photo-18.webp',
    imageAlt: 'Commercial DC EV fast charger cabinet showing internal power electronics',
    placeholderNote: 'Catalogue placeholder — enquire for available kW ratings, connector types & brand stock.',
  },
  {
    id: 'ac-wallbox-ev-charger',
    name: 'AC Wall-Mounted & Pedestal EV Chargers',
    category: 'EV Chargers',
    shortDescription:
      'Compact AC charging units for hotels, offices, and residential parking with dedicated MCB/RCCB protection and earthing integration.',
    image: '/assets/images/photo-24.webp',
    imageAlt: 'Outdoor pedestal EV charger installation in Mustang',
    placeholderNote: 'Catalogue placeholder — enquire for single/three-phase ratings & lead times.',
  },
  {
    id: 'mccb-switchgear',
    name: 'High-Capacity MCCB Switchgear (3P / 4P)',
    category: 'Electrical Protection Devices',
    shortDescription:
      'Molded Case Circuit Breakers for main LT incomers and heavy industrial/EV feeders, providing reliable thermal-magnetic overload and short-circuit protection.',
    image: '/assets/images/photo-5.webp',
    imageAlt: '3-pole 800A MCCB switchgear installed inside distribution enclosure',
    placeholderNote: 'Catalogue placeholder — enquire for ampere ratings, breaking capacity & brands.',
  },
  {
    id: 'mcb-rccb-rcbo-spd',
    name: 'MCB, RCCB, RCBO & Surge Protection Devices (SPD)',
    category: 'Electrical Protection Devices',
    shortDescription:
      'DIN-rail modular circuit breakers, earth-leakage breakers, combined RCBOs, and AC surge arresters for safe residential and commercial distribution.',
    image: '/assets/images/photo-8.webp',
    imageAlt: 'Distribution enclosure fitted with MCBs, RCCB, and AC surge protection devices',
    placeholderNote: 'Catalogue placeholder — enquire for pole configurations, sensitivity (mA) & availability.',
  },
  {
    id: 'lt-distribution-panel',
    name: 'Custom LT Distribution Panels & Busbar Chambers',
    category: 'Distribution Panels',
    shortDescription:
      'Powder-coated indoor/outdoor LT panels with color-coded R-Y-B copper busbars, incomer MCCB bays, and modular outgoing feeder banks.',
    image: '/assets/images/photo-10.webp',
    imageAlt: 'Custom LT panel with three-phase copper busbars and outgoing breakers',
    placeholderNote: 'Catalogue placeholder — built to project load schedule; enquire for custom specs.',
  },
  {
    id: 'solar-pv-modules',
    name: 'Solar PV Panels & Mounting Hardware',
    category: 'Solar Equipment',
    shortDescription:
      'Photovoltaic modules, galvanized mounting structures, DC combiner protection, and weatherproof PV cabling for rooftop and institutional solar plants.',
    image: '/assets/images/video-17-poster.webp',
    imageAlt: 'Rooftop solar photovoltaic array and junction wiring',
    placeholderNote: 'Catalogue placeholder — enquire for wattage, panel technology & warranty details.',
  },
  {
    id: 'commercial-online-ups',
    name: 'Commercial Online UPS & Solar PCU Inverters',
    category: 'UPS and Inverters',
    shortDescription:
      'Pure sine-wave inverters, solar Power Conditioning Units (PCU), and high-capacity online UPS systems for zero-transfer-time critical loads.',
    image: '/assets/images/photo-16.webp',
    imageAlt: 'Online UPS unit paired with solar tubular battery bank',
    placeholderNote: 'Catalogue placeholder — enquire for kVA capacities, phase options & supported banks.',
  },
  {
    id: 'tubular-smf-batteries',
    name: 'Tall Tubular & Commercial Backup Batteries',
    category: 'Batteries',
    shortDescription:
      'Deep-cycle tall tubular solar/inverter batteries and commercial backup batteries engineered for high cycle life and consistent discharge performance.',
    image: '/assets/images/photo-2.webp',
    imageAlt: 'Tall tubular battery bank connected to solar PCU inverter',
    placeholderNote: 'Catalogue placeholder — enquire for Ah ratings, brand options & rack packages.',
  },
  {
    id: 'chemical-earthing-kit',
    name: 'Chemical Earthing Electrodes & Backfill Compound',
    category: 'Earthing Equipment',
    shortDescription:
      'Copper-bonded earthing rods, conductive ground enhancement chemical compound, clamps, and pit chamber covers for stable low earth resistance.',
    image: '/assets/images/photo-31.webp',
    imageAlt: 'Installed copper earthing rod and chamber inspection pit',
    placeholderNote: 'Catalogue placeholder — enquire for rod length/diameter & complete pit installation.',
  },
];
