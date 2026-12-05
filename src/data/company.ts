export const COMPANY = {
  name: 'Powerline Engineering Pvt. Ltd.',
  shortName: 'Powerline Engineering',
  tagline: 'Electrical Engineering, EV Charging & Power Infrastructure Solutions',
  baseCity: 'Pokhara, Nepal',
  domain: 'powerlineengineering.com.np',
  // Verified WhatsApp & Phone contact provided by client
  phoneDisplay: '+977 985-6077770',
  phoneHref: 'tel:+9779856077770',
  whatsappNumber: '9779856077770',
  whatsappUrl: 'https://wa.me/9779856077770',
  whatsappPrefillUrl: (message: string) =>
    `https://wa.me/9779856077770?text=${encodeURIComponent(message)}`,

  // Client-verified Facebook page URL: leave empty until the client inserts their official URL
  facebookUrl: '',

  // Clearly labelled placeholders pending official confirmation from the company
  placeholders: {
    streetAddress: 'Pokhara, Kaski, Nepal (Exact street address pending confirmation)',
    email: 'info@powerlineengineering.com.np',
    emailStatusNote: 'Placeholder email — verify official company mailbox before launch',
    businessHours: 'Sunday – Friday: 9:00 AM – 6:00 PM (Hours pending confirmation)',
    registrationNote: 'Company registration / PAN / electrical license numbers pending client confirmation',
  },

  serviceRegions: ['Pokhara', 'Mustang', 'Gandaki Province & Across Nepal'],
} as const;
