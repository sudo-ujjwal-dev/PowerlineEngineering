export type ServiceGroupId =
  | 'ev-charging'
  | 'electrical'
  | 'solar-backup'
  | 'maintenance';

export interface ServiceGroup {
  id: ServiceGroupId;
  code: string;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface EngineeringService {
  id: string;
  slug: string;
  groupId: ServiceGroupId;
  code: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  scopeItems: string[];
  idealFor: string[];
  image: string;
  imageAlt: string;
  iconName:
    | 'EvCharger'
    | 'Zap'
    | 'ShieldCheck'
    | 'Ground'
    | 'Sun'
    | 'BatteryCharging'
    | 'Wrench'
    | 'ClipboardCheck';
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'ev-charging',
    code: 'DIV-01',
    label: 'EV CHARGING SOLUTIONS',
    title: 'EV Charging Solutions',
    summary:
      'End-to-end AC & DC electric vehicle charger installation, power conditioning, commissioning, and ongoing fault maintenance.',
    highlights: ['AC/DC charger installation', 'Maintenance', 'Troubleshooting'],
  },
  {
    id: 'electrical',
    code: 'DIV-02',
    label: 'ELECTRICAL SOLUTIONS',
    title: 'Electrical Solutions',
    summary:
      'Complete electrical installation, switchgear protection (MCB, MCCB, RCCB, RCBO), LT panels, and low-resistance chemical earthing.',
    highlights: [
      'MCB, MCCB, RCCB and RCBO',
      'Earthing and grounding',
      'LT Panel-related services',
    ],
  },
  {
    id: 'solar-backup',
    code: 'DIV-03',
    label: 'SOLAR & BACKUP',
    title: 'Solar & Backup',
    summary:
      'Reliable clean-energy generation and uninterrupted power backup with solar PV systems, online UPS units, inverters, and battery banks.',
    highlights: ['Solar power systems', 'UPS', 'Inverters', 'Batteries'],
  },
  {
    id: 'maintenance',
    code: 'DIV-04',
    label: 'MAINTENANCE & REPAIR',
    title: 'Maintenance & Repair',
    summary:
      'Structured fault troubleshooting, corrective repair, and preventive Annual Maintenance Contracts (AMC) to keep critical infrastructure safe.',
    highlights: [
      'Electrical troubleshooting',
      'Repair and maintenance',
      'Annual Maintenance Contracts',
    ],
  },
];

export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    id: 'ev-charger',
    slug: 'ev-charger-installation-maintenance',
    groupId: 'ev-charging',
    code: 'SRV-01',
    title: 'EV Charger Installation & Maintenance',
    shortDescription:
      'Site assessment, AC/DC EV charger installation, heavy armoured cabling, and periodic servicing for commercial and hospitality hubs.',
    detailedDescription:
      'We execute full AC and DC fast-charger deployments — from upstream transformer and LT feeder coordination to weatherproof mounting, dedicated MCCB/RCCB protection, dedicated chemical earthing, and post-commissioning troubleshooting.',
    scopeItems: [
      'AC wallbox & DC fast charger mounting, cabling, and termination',
      'Dedicated upstream LT distribution panel & protection integration',
      'Charger commissioning, load testing, and fault diagnostics',
      'Scheduled preventive maintenance and field troubleshooting',
    ],
    idealFor: ['Highway EV stations', 'Hotels & resorts', 'Commercial parking', 'Fleet depots'],
    image: '/assets/images/photo-24.webp',
    imageAlt: 'Dual DC EV fast chargers being wired and commissioned by Powerline Engineering technicians',
    iconName: 'EvCharger',
  },
  {
    id: 'electrical-installation',
    slug: 'electrical-installation-maintenance',
    groupId: 'electrical',
    code: 'SRV-02',
    title: 'Electrical Installation & Maintenance',
    shortDescription:
      'Commercial and industrial electrical wiring, LT panel fabrication/installation, armoured feeder termination, and routine upkeep.',
    detailedDescription:
      'Structured low-tension electrical installations built for long-term load stability and safety. Our scope covers LT distribution panels, busbar assemblies, armoured cable laying, metering enclosures, and commercial interior power circuits.',
    scopeItems: [
      'LT distribution board and main panel installation & busbar termination',
      'Three-phase armoured power cable routing, crimping, and lugging',
      'Energy meter enclosures, feeder branching, and load balancing',
      'Commercial and institutional lighting & power distribution setups',
    ],
    idealFor: ['Commercial buildings', 'Hotels & lodges', 'Workshops & facilities', 'Charging stations'],
    image: '/assets/images/photo-10.webp',
    imageAlt: 'LT distribution panel with color-coded copper busbars and MCCB feeders',
    iconName: 'Zap',
  },
  {
    id: 'protection-devices',
    slug: 'mcb-mccb-rccb-rcbo-installation',
    groupId: 'electrical',
    code: 'SRV-03',
    title: 'MCB, MCCB, RCCB & RCBO Installation',
    shortDescription:
      'Precision selection and installation of overload, short-circuit, earth-leakage, and surge protection devices across single and three-phase panels.',
    detailedDescription:
      'Proper protection coordination protects personnel and high-value equipment from faults, overloads, and leakage currents. We install and upgrade MCBs, high-breaking-capacity MCCBs, RCCBs, RCBOs, and Surge Protection Devices (SPDs).',
    scopeItems: [
      'High-rating 3-pole / 4-pole MCCB installation (up to main incomer feeders)',
      'MCB sub-distribution bank assembly and clean circuit labeling',
      'RCCB & RCBO earth-leakage and shock protection integration',
      'AC Surge Protection Device (SPD) installation for sensitive loads',
    ],
    idealFor: ['Main LT incomers', 'EV charger feeders', 'Commercial DBs', 'Sensitive equipment lines'],
    image: '/assets/images/photo-5.webp',
    imageAlt: '800A 3-pole MCCB switchgear installed with heavy R-Y-B phase cables',
    iconName: 'ShieldCheck',
  },
  {
    id: 'chemical-earthing',
    slug: 'chemical-earthing-grounding',
    groupId: 'electrical',
    code: 'SRV-04',
    title: 'Chemical Earthing & Grounding',
    shortDescription:
      'Low-resistance chemical earthing pits with copper-bonded electrodes, conductive backfill compound, and accessible inspection chambers.',
    detailedDescription:
      'Effective grounding is essential for EV chargers, UPS systems, LT panels, and lightning/surge protection. We excavate deep earth pits, install copper-bonded electrodes, pour moisture-retaining conductive chemical compound, and construct inspection chambers.',
    scopeItems: [
      'Earth pit boring/excavation suited to local soil strata',
      'Copper-bonded earthing electrode installation and clamp termination',
      'Conductive chemical backfill compound mixing and pouring',
      'Masonry inspection pit cover and dedicated earth busbar bonding',
    ],
    idealFor: ['EV charging stations', 'Transformer neutrals', 'Solar & UPS rooms', 'Commercial buildings'],
    image: '/assets/images/photo-23.webp',
    imageAlt: 'Copper-bonded earthing electrode positioned inside excavated chemical earthing pit',
    iconName: 'Ground',
  },
  {
    id: 'solar-power',
    slug: 'solar-power-system-installation',
    groupId: 'solar-backup',
    code: 'SRV-05',
    title: 'Solar Power System Installation',
    shortDescription:
      'Rooftop solar PV array mounting, DC/AC cabling, solar PCU integration, and periodic solar panel & junction inspection.',
    detailedDescription:
      'Clean solar generation tailored to Nepal’s terrain and load profiles. We handle rooftop mounting structures, PV string wiring, DC/AC surge & MCB isolation, solar Power Conditioning Unit (PCU) setup, and preventive field servicing.',
    scopeItems: [
      'Rooftop PV module mounting structure alignment and anchoring',
      'Weatherproof PV string cabling, junction boxes, and isolation',
      'Solar PCU / hybrid inverter and battery bank integration',
      'Scheduled solar array inspection, connection checks, and maintenance',
    ],
    idealFor: ['Homes & residences', 'Hotels & lodges', 'Remote sites', 'Offices & clinics'],
    image: '/assets/images/video-17-poster.webp',
    imageAlt: 'Engineer inspecting rooftop solar photovoltaic panels and wiring box',
    iconName: 'Sun',
  },
  {
    id: 'ups-inverter-battery',
    slug: 'ups-inverter-battery-installation',
    groupId: 'solar-backup',
    code: 'SRV-06',
    title: 'UPS, Inverter & Battery Installation',
    shortDescription:
      'Commercial online UPS systems, sine-wave inverters, multi-tier battery racks, series/parallel string cabling, and battery diagnostics.',
    detailedDescription:
      'From compact office backup setups to multi-rack commercial UPS banks, we engineer clean battery interconnections, balanced DC bus cabling, protective DC isolation, and electronic State-of-Health (SOH) & internal resistance testing.',
    scopeItems: [
      'Commercial online UPS and solar/sine-wave inverter commissioning',
      'Heavy-duty steel battery rack setup and tubular/SMF battery banks',
      'Series-parallel DC interconnection with crimped lugs & protection',
      'Digital battery analyzer testing (SOH, SOC, voltage & internal resistance)',
    ],
    idealFor: ['Offices & banks', 'Healthcare clinics', 'Hospitality', 'IT & server rooms'],
    image: '/assets/images/photo-22.webp',
    imageAlt: 'Commercial online UPS system connected to multi-tier backup battery rack',
    iconName: 'BatteryCharging',
  },
  {
    id: 'troubleshooting-repair',
    slug: 'electrical-troubleshooting-repair',
    groupId: 'maintenance',
    code: 'SRV-07',
    title: 'Electrical Troubleshooting & Repair',
    shortDescription:
      'Systematic fault isolation, breaker tripping diagnosis, cable termination repair, battery health testing, and charger fault recovery.',
    detailedDescription:
      'When electrical equipment trips, overheats, or goes offline, fast root-cause diagnosis prevents prolonged downtime. Our technicians troubleshoot LT feeders, EV charger power electronics, UPS/battery banks, and HT/LT cable terminations.',
    scopeItems: [
      'Root-cause diagnosis of tripping MCCBs, RCCBs, and distribution faults',
      'Battery bank diagnostics, terminal cleaning, and cell replacement checks',
      'EV charger cabinet inspection, contactor/module checks, and restoration',
      'Damaged cable lug re-crimping and heat-shrink termination repair',
    ],
    idealFor: ['Unexpected outages', 'Tripping breakers', 'Degraded battery banks', 'Offline EV chargers'],
    image: '/assets/images/photo-21.webp',
    imageAlt: 'Digital battery health analyzer measuring SOH, SOC, and internal resistance',
    iconName: 'Wrench',
  },
  {
    id: 'amc',
    slug: 'annual-maintenance-contract-amc',
    groupId: 'maintenance',
    code: 'SRV-08',
    title: 'Annual Maintenance Contract (AMC)',
    shortDescription:
      'Planned periodic inspections, preventive cleaning, torque verification, earthing & backup testing, and priority engineering support.',
    detailedDescription:
      'Our Annual Maintenance Contracts help commercial facilities, EV charging operators, and hospitality properties maintain safety and uptime year-round through structured inspection checklists and priority troubleshooting response.',
    scopeItems: [
      'Scheduled preventive maintenance visits for panels, EV chargers & UPS',
      'Battery bank cleaning, terminal tightening, and SOH/load verification',
      'Switchgear contact, busbar torque, and enclosure dust-clearance checks',
      'Priority fault response and documented site inspection notes',
    ],
    idealFor: ['EV charging hubs', 'Hotels & resorts', 'Commercial complexes', 'Institutional campuses'],
    image: '/assets/images/photo-3.webp',
    imageAlt: 'Serviced and cleaned commercial backup battery bank maintained under preventive care',
    iconName: 'ClipboardCheck',
  },
];
