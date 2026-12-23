export const COMPANY = {
  name: 'Powerline Engineering Pvt. Ltd.',
  shortName: 'Powerline Engineering',
  tagline: 'Electrical Engineering, EV Charging & Power Infrastructure Solutions',
  baseCity: 'Pokhara, Nepal',
  domain: 'powerlineengineering.com.np',
  streetAddress: 'Jalpa Road, Pokhara-8, Kaski',
  email: 'info@powerlineengineering.com.np',
  businessHours: 'Sunday – Friday: 9:00 AM – 6:00 PM',
  phoneDisplay: '+977 985-6077770',
  phoneHref: 'tel:+9779856077770',
  whatsappNumber: '9779856077770',
  whatsappUrl: 'https://wa.me/9779856077770',
  whatsappPrefillUrl: (message: string) =>
    `https://wa.me/9779856077770?text=${encodeURIComponent(message)}`,

  // Add your official Facebook page URL here when ready
  facebookUrl: '',

  mapEmbedUrl: 'https://www.google.com/maps?q=28.2117901%2C83.9824295&z=17&output=embed',
  mapLinkUrl:
    "https://www.google.com/maps/place/28%C2%B012'42.4%22N+83%C2%B058'56.8%22E/@28.2117195,83.981516,18.3z/data=!4m4!3m3!8m2!3d28.2117901!4d83.9824295?hl=en&entry=ttu",

  serviceRegions: ['Pokhara', 'Mustang', 'Gandaki Province & Across Nepal'],
} as const;
