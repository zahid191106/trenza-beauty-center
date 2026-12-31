export type SalonServiceCategory =
  | 'All'
  | 'Hair & Scalp'
  | 'Nails & Lashes'
  | 'Skin & Body';

export interface SalonServiceDetail {
  id: string;
  name: string;
  category: Exclude<SalonServiceCategory, 'All'>;
  price: string;
  duration: string;
  image: string;
  summary: string;
  details: string;
  includes: string[];
  seoDescription: string;
  keywords: string[];
  popular?: boolean;
}

export const SALON_SERVICE_CATEGORIES: SalonServiceCategory[] = [
  'All',
  'Hair & Scalp',
  'Nails & Lashes',
  'Skin & Body',
];

export const ALL_SALON_SERVICES: SalonServiceDetail[] = [
  {
    id: 'hair-treatments-coloring',
    name: 'Hair Treatments / Hair Coloring',
    category: 'Hair & Scalp',
    price: 'AED 200+',
    duration: '90–150 mins',
    image: '/images/services/hairs-treatments.webp',
    summary:
      'Explore hair treatments and coloring options selected around your hair, preferred shade, and desired finish.',
    details:
      'Discuss your current hair, color goals, and treatment preferences before choosing a service. TRENZA Beauty Center offers hair treatments and hair coloring in Abu Dhabi, with the final service confirmed with the salon before your appointment.',
    includes: ['Shade consultation', 'Bond/moisture mask', 'Blow-dry finish'],
    seoDescription:
      'Explore hair treatments and hair coloring in Abu Dhabi at TRENZA Beauty Center. Review service options and book by WhatsApp.',
    keywords: [
      'hair treatments Abu Dhabi',
      'hair coloring Abu Dhabi',
      'hair color salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
    popular: true,
  },
  {
    id: 'hair-cut',
    name: 'Hair Cut',
    category: 'Hair & Scalp',
    price: 'AED 85+',
    duration: '45 mins',
    image: '/images/services/hairs-cut.webp',
    summary:
      'Choose a haircut shaped around your preferred length, style, and everyday routine.',
    details:
      'Share the length and look you have in mind with the stylist before your cut. Book a hair cut at TRENZA Beauty Center in Abu Dhabi and confirm the service details directly with the salon.',
    includes: ['Wash & scalp massage', 'Precision cut', 'Light styling'],
    seoDescription:
      'Book a hair cut in Abu Dhabi at TRENZA Beauty Center. Explore the service details and request an appointment on WhatsApp.',
    keywords: [
      'hair cut Abu Dhabi',
      'women haircut Abu Dhabi',
      'hair salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
  },
  {
    id: 'hairstyles',
    name: 'Hairstyles',
    category: 'Hair & Scalp',
    price: 'AED 115+',
    duration: '45–75 mins',
    image: '/images/services/hairs-styling.webp',
    summary:
      'Find a hairstyle for your preferred finish, from a smooth blowout to waves, braids, or an updo.',
    details:
      'Tell the team about the style and finish you would like, and confirm the appointment requirements before booking. TRENZA offers hairstyling services in Abu Dhabi for everyday looks and special occasions.',
    includes: ['Heat-protect prep', 'Custom finish', 'Hold mist'],
    seoDescription:
      'Explore hairstyling in Abu Dhabi at TRENZA Beauty Center, including blowouts, waves, braids, and updos. Book by WhatsApp.',
    keywords: [
      'hairstyles Abu Dhabi',
      'hair styling Abu Dhabi',
      'blowout Abu Dhabi',
      'TRENZA Beauty Center',
    ],
    popular: true,
  },
  {
    id: 'japanese-headspa-massage',
    name: 'Japanese Headspa Massage',
    category: 'Hair & Scalp',
    price: 'AED 250+',
    duration: '60–75 mins',
    image: '/images/services/headspa.webp',
    summary:
      'Take time for a Japanese-inspired headspa massage focused on scalp care and relaxation.',
    details:
      'A Japanese headspa massage combines a relaxing scalp-focused experience with time to unwind. Contact TRENZA Beauty Center in Abu Dhabi to confirm the session details and availability that suit you.',
    includes: ['Scalp analysis', 'Steam & detox wash', 'Signature blowout'],
    seoDescription:
      'Discover Japanese headspa massage in Abu Dhabi at TRENZA Beauty Center. Check session details and book by WhatsApp.',
    keywords: [
      'Japanese headspa Abu Dhabi',
      'head spa massage Abu Dhabi',
      'scalp massage Abu Dhabi',
      'TRENZA Beauty Center',
    ],
    popular: true,
  },
  {
    id: 'nail-extensions',
    name: 'Nail Extensions',
    category: 'Nails & Lashes',
    price: 'AED 150+',
    duration: '75–105 mins',
    image: '/images/services/nail-extensions.webp',
    summary:
      'Choose nail extension options, length, and shape to match the look you want.',
    details:
      'Discuss your preferred length, shape, and extension option with the nail artist before booking. TRENZA Beauty Center provides nail extension appointments in Abu Dhabi; ask the team to confirm materials, price, and availability.',
    includes: ['Cuticle prep', 'Length & shape build', 'Cuticle oil finish'],
    seoDescription:
      'Explore nail extensions in Abu Dhabi at TRENZA Beauty Center. Ask about available options, pricing, and appointments on WhatsApp.',
    keywords: [
      'nail extensions Abu Dhabi',
      'nail salon Abu Dhabi',
      'gel nail extensions Abu Dhabi',
      'TRENZA Beauty Center',
    ],
  },
  {
    id: 'nail-art',
    name: 'Nail Art',
    category: 'Nails & Lashes',
    price: 'AED 10+',
    duration: '15–45 mins',
    image: '/images/services/nails-art.webp',
    summary:
      'Personalize your manicure with nail art, from clean details to expressive designs.',
    details:
      'Bring a reference or describe the colors and design you prefer. Nail art options and appointment time can vary with the design, so contact TRENZA Beauty Center in Abu Dhabi to confirm the details.',
    includes: ['Design planning', 'Precision detailing', 'High-gloss seal'],
    seoDescription:
      'Book nail art in Abu Dhabi at TRENZA Beauty Center. Share your preferred design and confirm availability by WhatsApp.',
    keywords: [
      'nail art Abu Dhabi',
      'nail designs Abu Dhabi',
      'nail salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
    popular: true,
  },
  {
    id: 'eyelash-extensions',
    name: 'Eyelash Extensions',
    category: 'Nails & Lashes',
    price: 'AED 150+',
    duration: '75–120 mins',
    image: '/images/services/eyelash-extensions.webp',
    summary:
      'Choose an eyelash extension look and discuss the available style options before your appointment.',
    details:
      'Tell the lash artist the look you prefer, from subtle definition to a fuller finish. Contact TRENZA Beauty Center for eyelash extensions in Abu Dhabi and confirm style options and aftercare guidance.',
    includes: ['Lash bath', 'Curl & length mapping', 'Aftercare brush'],
    seoDescription:
      'Explore eyelash extensions in Abu Dhabi at TRENZA Beauty Center. Ask about styles and book an appointment on WhatsApp.',
    keywords: [
      'eyelash extensions Abu Dhabi',
      'lash extensions Abu Dhabi',
      'lash salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
  },
  {
    id: 'facial-treatments',
    name: 'Facial Treatments',
    category: 'Skin & Body',
    price: 'AED 150+',
    duration: '60 mins',
    image: '/images/services/facial.webp',
    summary:
      'Explore facial treatment options and discuss your skin goals with the salon before booking.',
    details:
      'Tell the team what you are looking for in a facial and ask which options are available for your appointment. TRENZA Beauty Center offers facial treatments in Abu Dhabi; confirm the selected treatment and price with the salon.',
    includes: ['Skin check', 'Steam & extraction', 'SPF & serum finish'],
    seoDescription:
      'Find facial treatments in Abu Dhabi at TRENZA Beauty Center. Explore options and book a facial appointment by WhatsApp.',
    keywords: [
      'facial treatments Abu Dhabi',
      'facial Abu Dhabi',
      'beauty salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
    popular: true,
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'Skin & Body',
    price: 'AED 35+',
    duration: '20–60 mins',
    image: '/images/services/waxing.webp',
    summary:
      'Ask about waxing for your preferred treatment area and confirm appointment details with the salon.',
    details:
      'Waxing services can vary by treatment area and appointment needs. Contact TRENZA Beauty Center in Abu Dhabi to discuss the area you would like treated and confirm current options and pricing.',
    includes: ['Pre-wax cleanse', 'Hygienic single-use applicators', 'Soothing lotion'],
    seoDescription:
      'Book waxing in Abu Dhabi at TRENZA Beauty Center. Confirm available treatment areas, pricing, and appointment times by WhatsApp.',
    keywords: [
      'waxing Abu Dhabi',
      'waxing salon Abu Dhabi',
      'beauty salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
  },
  {
    id: 'threading',
    name: 'Threading',
    category: 'Skin & Body',
    price: 'AED 20+',
    duration: '15–30 mins',
    image: '/images/services/threading.webp',
    summary:
      'Book threading for brows or other facial areas and discuss the shape you prefer.',
    details:
      'Share your preferred brow shape or the facial area you would like threaded before the appointment. TRENZA Beauty Center offers threading in Abu Dhabi; contact the team to confirm service options and availability.',
    includes: ['Symmetry mapping', 'Thread sculpting', 'Cooling gel'],
    seoDescription:
      'Explore threading in Abu Dhabi at TRENZA Beauty Center. Ask about brows and facial threading appointments on WhatsApp.',
    keywords: [
      'threading Abu Dhabi',
      'eyebrow threading Abu Dhabi',
      'beauty salon Abu Dhabi',
      'TRENZA Beauty Center',
    ],
  },
  {
    id: 'moroccan-bath',
    name: 'Moroccan Bath',
    category: 'Skin & Body',
    price: 'AED 250+',
    duration: '60–75 mins',
    image: '/images/services/moroccanbath.webp',
    summary:
      'Experience a traditional Moroccan bath and ask the team about the available session options.',
    details:
      'A Moroccan bath offers a traditional bath and body-care experience. Contact TRENZA Beauty Center in Abu Dhabi to confirm the session details, what to bring, and current appointment availability.',
    includes: ['Steam session', 'Kessa scrub', 'Hydrating body butter'],
    seoDescription:
      'Discover a Moroccan bath in Abu Dhabi at TRENZA Beauty Center. Confirm session details and reserve your appointment on WhatsApp.',
    keywords: [
      'Moroccan bath Abu Dhabi',
      'Moroccan bath salon Abu Dhabi',
      'hammam Abu Dhabi',
      'TRENZA Beauty Center',
    ],
    popular: true,
  },
  {
    id: 'massage',
    name: 'Massage',
    category: 'Skin & Body',
    price: 'AED 190+',
    duration: '60–90 mins',
    image: '/images/services/massage.webp',
    summary:
      'Choose a massage appointment and discuss your preferences with the salon when booking.',
    details:
      'Let the team know what kind of massage experience you are looking for and confirm the available session options. TRENZA Beauty Center offers massage appointments in Abu Dhabi; contact the salon to check availability.',
    includes: ['Pressure check', 'Warm oil therapy', 'Herbal tea cooldown'],
    seoDescription:
      'Explore massage services in Abu Dhabi at TRENZA Beauty Center. Check available session options and book by WhatsApp.',
    keywords: [
      'massage Abu Dhabi',
      'massage salon Abu Dhabi',
      'beauty and wellness Abu Dhabi',
      'TRENZA Beauty Center',
    ],
  },
];

export const SALON_SERVICES = ALL_SALON_SERVICES.map(
  (service) => service.name
);

export function getServiceBySlug(
  slug: string
): SalonServiceDetail | undefined {
  return ALL_SALON_SERVICES.find((service) => service.id === slug);
}

export function getRelatedServices(
  current: SalonServiceDetail,
  limit = 3
): SalonServiceDetail[] {
  const sameCategory = ALL_SALON_SERVICES.filter(
    (service) =>
      service.id !== current.id && service.category === current.category
  );
  const fallback = ALL_SALON_SERVICES.filter(
    (service) =>
      service.id !== current.id && service.category !== current.category
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}
