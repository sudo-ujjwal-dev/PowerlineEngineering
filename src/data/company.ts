export const COMPANY = {
  name: 'Powerline Engineering Pvt. Ltd.',
  shortName: 'Powerline Engineering',
  tagline: 'Electrical Engineering, EV Charging & Power Infrastructure Solutions',
  baseCity: 'Pokhara, Nepal',
  domain: 'powerlineengineering.com.np',
  streetAddress: 'Jalpa Road, Pokhara-8, Kaski',
  email: 'info@powerlineengineering.com.np',
  // Verified WhatsApp & Phone contact provided by client
  phoneDisplay: '+977 985-6077770',
  phoneHref: 'tel:+9779856077770',
  whatsappNumber: '9779856077770',
  whatsappUrl: 'https://wa.me/9779856077770',
  whatsappPrefillUrl: (message: string) =>
    `https://wa.me/9779856077770?text=${encodeURIComponent(message)}`,

  // Client-verified Facebook page URL: leave empty until the client inserts their official URL
  facebookUrl: '',

  // Details still pending confirmation from the company
  placeholders: {
    businessHours: 'Sunday – Friday: 9:00 AM – 6:00 PM (Hours pending confirmation)',
    registrationNote: 'Company registration / PAN / electrical license numbers pending client confirmation',
  },

  serviceRegions: ['Pokhara', 'Mustang', 'Gandaki Province & Across Nepal'],
} as const;
