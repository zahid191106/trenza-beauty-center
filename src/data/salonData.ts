import { SALON_SERVICES } from '@/app/services/servicesData';

export { SALON_SERVICES };

// Salon Information and Data
export const SALON_INFO = {
  name: 'TRENZA Beauty Center',
  brandTitle: 'TRENZA',
  brandSubtitle: 'Beauty Center',
  tagline: 'Hair, Nails, Skin & Wellness',
  mobileNumber: '+971 56 6019 488',
  landlineNumber: '(02) 675 2805',
  email: 'trenza.ladies@gmail.com',
  address:
    'Airport Road, Al Nahyan Zone 1, Taghreed Tower, beside Al Wahda Mall, Abu Dhabi, UAE',
};

const WHATSAPP_NUMBER = SALON_INFO.mobileNumber.replace(/\D/g, '');

/////////// Series of Popular Services //////////
export interface FeaturedService {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const FEATURED_SERVICES: FeaturedService[] = [
  {
    id: 'nails',
    title: 'NAILS',
    description: 'Nail extensions, manicures, pedicures, and custom nail art.',
    image: '/images/s-2.png',
    imageAlt: 'Nail services at TRENZA Beauty Center',
  },
  {
    id: 'hair',
    title: 'HAIR',
    description: 'Hair treatments, coloring, cuts, and hairstyles.',
    image: '/images/s-1.png',
    imageAlt: 'Hair services at TRENZA Beauty Center',
  },
  {
    id: 'moroccan-bath-massage',
    title: 'MOROCCAN BATH & MASSAGE',
    description: 'Traditional Moroccan bath experiences and relaxing massage treatments.',
    image: '/images/shop-4.webp',
    imageAlt: 'Moroccan bath and massage services at TRENZA Beauty Center',
  },
  {
    id: 'facial',
    title: 'FACIAL',
    description: 'Cleansing, hydrating, and brightening facial treatments.',
    image: '/images/s-3.png',
    imageAlt: 'Facial treatment at TRENZA Beauty Center',
  },
  {
    id: 'eyebrows-micro-shading',
    title: 'EYEBROWS (MICRO-SHADING)',
    description: 'Soft, natural-looking micro-shading for defined and fuller eyebrows.',
    image: '/images/slide-2.webp',
    imageAlt: 'Eyebrow micro-shading service at TRENZA Beauty Center',
  },
];

//////////////// My Team Section Data  ////////////////
export interface Stylist {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const STYLISTS: Stylist[] = [
  {
    id: 'perri-jonas',
    name: 'PERRI JONAS',
    role: 'HAIR STYLIST',
    image: '/images/slide-4.webp',
    bio: 'Creative hair styling tailored to your look, style, and occasion.',
  },
  {
    id: 'airene-molly',
    name: 'AIRENE MOLLY',
    role: 'MAKE UP ARTIST',
    image: '/images/slide-3.webp',
    bio: 'Makeup looks thoughtfully matched to your personal style and occasion.',
  },
  {
    id: 'alexi-allen',
    name: 'ALEXI ALLEN',
    role: 'MASSAGE SPECIALIST',
    image: '/images/slide-2.webp',
    bio: 'Relaxing massage sessions focused on comfort and well-being.',
  },
  {
    id: 'sofia-kelly',
    name: 'SOFIA KELLY',
    role: 'MASSAGE SPECIALIST',
    image: '/images/slide-1.webp',
    bio: 'Personalized massage care to help you unwind and feel restored.',
  },
];

///////////////// Function to generate WhatsApp booking URL ///////////////////
export function getWhatsAppBookingUrl(details?: {
  service?: string;
  tagline?: string;
}) {
  const lines = [
    `Hello ${SALON_INFO.name}, I would like to book an appointment!`,
    details?.service ? `Interested in: ${details.service}` : '',
    details?.tagline ? `(${details.tagline})` : '',
    `Please let me know available slots.`,
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}


//////////////////// Hero Slides Data /////////////////////
export interface HeroSlide {
  badge: string;
  subTitle: string;
  titleWord1: string;
  titleWord2: string;
  description: string;
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    badge: 'HAIR TREATMENTS & COLOR',
    subTitle: 'YOUR STYLE, YOUR WAY',
    titleWord1: 'CUTS, COLOR',
    titleWord2: '& STYLING',
    description:
      'Explore hair treatments, hair coloring, hair cuts, and hairstyles at TRENZA.',
    image: '/images/bg/slid-1.png',
  },
  {
    badge: 'HAIR CUTS & STYLING',
    subTitle: 'YOUR STYLE, YOUR WAY',
    titleWord1: 'FIND YOUR',
    titleWord2: 'NEW STYLE',
    description:
      'Choose a hair cut or hairstyle that suits the look you have in mind.',
    image: '/images/bg/slid-2.png',
  },
  {
    badge: 'NAILS & LASHES',
    subTitle: 'THE FINISHING TOUCH',
    titleWord1: 'NAIL ART',
    titleWord2: '& LASH EXTENSIONS',
    description:
      'Choose from nail extensions, nail art, and eyelash extensions.',
    image: '/images/bg/slid-3.png',
  },
  {
    badge: 'FACIALS & BODY CARE',
    subTitle: 'PAUSE, RESET, RESTORE',
    titleWord1: 'CARE FOR',
    titleWord2: 'YOU',
    description:
      'Book facial treatments, waxing, threading, Japanese headspa massage, Moroccan bath, or massage.',
    image: '/images/bg/slid-4.png',
  },
  {
    badge: 'SPA & WELLNESS',
    subTitle: 'YOUR MOMENT TO UNWIND',
    titleWord1: 'A MOMENT',
    titleWord2: 'FOR YOU',
    description:
      'Relax with a Japanese headspa massage, Moroccan bath, or massage.',
    image: '/images/bg/slid-5.png',
  },
];

////////////////// Client Reviews Section Data //////////////////
export interface ClientReview {
  id: string;
  clientName: string;
  styledBy: string;
  quote: string;
  avatar: string;
}

export const HAPPY_CLIENTS: ClientReview[] = [
  {
    id: 'laura-helm',
    clientName: 'LAURA HELM',
    styledBy: 'STYLED BY: PERRI JONAS',
    quote:
      'TRENZA Beauty center has been providing me with a variety of services for quite some time, and I keep returning because their expertise.',
    avatar: '/images/s-1.png',
  },
  {
    id: 'poly-grey',
    clientName: 'POLY GREY',
    styledBy: 'STYLED BY: PERRI JONAS',
    quote:
      'TRENZA Beauty center provided an incredible hair transformation for both me and my mother. Everything was extremely professional.',
    avatar: '/images/s-2.png',
  },
  {
    id: 'sophia-alan',
    clientName: 'SOPHIA ALAN',
    styledBy: 'STYLED BY: PERRI JONAS',
    quote:
      "It's a fantastic experience, especially because I adore Perri Jonas's haircuts. They are incredibly kind people.",
    avatar: '/images/s-3.png',
  },
  {
    id: 'noor-mansoor',
    clientName: 'NOOR MANSOOR',
    styledBy: 'STYLED BY: AIRENE MOLLY',
    quote:
      'My bridal glow and soft-glam makeup lasted all evening without creasing. The pink and gold studio feels so calm and spotless.',
    avatar: '/images/s-2.png',
  },
];

////////////////// Blog Posts Section Data //////////////////
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorAvatar: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'beauty-is-natural',
    title: 'BEAUTY IS NATURAL',
    excerpt:
      'TRENZA Beauty center provides a variety of beauty services that will help you feel and appear your best. Our services range from hair care products and styling to makeup.',
    authorName: 'JULIA ADAM',
    authorAvatar: '/images/s-1.png',
    image: '/images/shop-1.webp',
    imageAlt: 'Natural facial beauty treatment at TRENZA Beauty center',
    href: '#blog-beauty-is-natural',
  },
  {
    id: 'skin-care-routine',
    title: 'SKIN CARE ROUTINE',
    excerpt:
      'TRENZA Beauty center provides a variety of beauty services that will help you feel and appear your best. Our services range from hair care products and styling to makeup.',
    authorName: 'ALAN ZOE',
    authorAvatar: '/images/s-2.png',
    image: '/images/shop-2.webp',
    imageAlt: 'Woman with facial mask during skin care routine',
    href: '#blog-skin-care-routine',
  },
  {
    id: 'make-up-is-beauty',
    title: 'MAKE UP IS BEAUTY',
    excerpt:
      'TRENZA Beauty center provides a variety of beauty services that will help you feel and appear your best. Our services range from hair care products and styling to makeup.',
    authorName: 'MINA MOON',
    authorAvatar: '/images/s-3.png',
    image: '/images/shop-3.webp',
    imageAlt: 'Makeup application at TRENZA Beauty center',
    href: '#blog-make-up-is-beauty',
  },
];

/////////// Special Promotions Section Data ///////////////
export interface SpecialOffer {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  price: string;
  originalPrice: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'bridal-glow-package',
    badge: 'SAVE 25%',
    title: 'BRIDAL GLOW PACKAGE',
    subtitle: 'Full Makeup + Hair Styling + Facial',
    price: 'AED 499',
    originalPrice: 'AED 665',
    description:
      'Complete bridal prep with a brightening facial, luxury hair styling, and long-wear soft-glam makeup tailored to you.',
    image: '/images/shop-4.webp',
    imageAlt: 'Bridal glow package at TRENZA Beauty center',
    featured: true,
  },
  {
    id: 'hair-spa-blowout',
    badge: '20% OFF',
    title: 'HAIR SPA & BLOWOUT',
    subtitle: 'Deep Conditioning + Silk Blowout',
    price: 'AED 199',
    originalPrice: 'AED 249',
    description:
      'Restore shine and softness with a nourishing keratin spa mask followed by a smooth salon blowout.',
    image: '/images/offer-hair-spa.jpg',
    imageAlt: 'Hair spa and blowout offer at TRENZA Beauty center',
  },
  {
    id: 'mani-pedi-combo',
    badge: 'HOT DEAL',
    title: 'LUXE MANI & PEDI COMBO',
    subtitle: 'Classic Manicure + Spa Pedicure',
    price: 'AED 149',
    originalPrice: 'AED 195',
    description:
      'Relax in our plush pink pedicure suite with full cuticle care, gentle exfoliation, and classic polish.',
    image: '/images/offer-nails.jpg',
    imageAlt: 'Manicure and pedicure combo at TRENZA Beauty center',
  },
];

//////////// Why Choose Us Section Data /////////////
export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'shield' | 'heart' | 'clock';
}

export const WHY_CHOOSE_TRENZA: WhyChooseItem[] = [
  {
    id: 'certified-artists',
    title: 'EXPERT STYLISTS',
    description:
      'Trained hair stylists, braiding specialists, estheticians, and makeup artists focused on precision and healthy results.',
    icon: 'sparkles',
  },
  {
    id: 'hygiene-first',
    title: 'HOSPITAL-GRADE HYGIENE',
    description:
      'Sterilized tools, fresh linens, and spotless wash, pedicure, and treatment suites on every single visit.',
    icon: 'shield',
  },
  {
    id: 'luxury-ambiance',
    title: 'CALM PINK & GOLD SUITE',
    description:
      'Thoughtfully designed blush lounges, warm cove lighting, and relaxing spa chairs for stress-free care.',
    icon: 'heart',
  },
  {
    id: 'instant-booking',
    title: 'DIRECT WHATSAPP CARE',
    description:
      'Fast appointment scheduling, transparent service details, and tailored recommendations without back-and-forth.',
    icon: 'clock',
  },
];

//////// About Us Section Data /////////////
export interface AboutHighlight {
  value: string;
  label: string;
}

export const ABOUT_TRENZA = {
  eyebrow: 'OUR STORY',
  title: 'ABOUT TRENZA',
  lead:
    'TRENZA Beauty Center offers hair, nail, lash, facial, and wellness services in Abu Dhabi.',
  body:
    'Located in Taghreed Tower on Airport Road, beside Al Wahda Mall, TRENZA Beauty Center offers hair treatments and coloring, hair cuts, hairstyles, Japanese headspa massage, nail extensions and nail art, eyelash extensions, facial treatments, waxing, threading, Moroccan bath, and massage.',
  image: '/images/shop-5.webp',
  imageAlt: 'TRENZA Beauty Center',
  highlights: [
    { value: String(SALON_SERVICES.length), label: 'Salon Services' },
    { value: 'Abu Dhabi', label: 'Location' },
    { value: 'Instant', label: 'WhatsApp Booking' },
  ] satisfies AboutHighlight[],
};

////////// Services Section Data /////////////
export type MenuCategory =
  | 'All'
  | 'Hair'
  | 'Nails & Lashes'
  | 'Skin & Beauty'
  | 'Spa & Wellness';

export interface MenuServiceItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Hair',
  'Nails & Lashes',
  'Skin & Beauty',
  'Spa & Wellness',
];

export const POPULAR_MENU_ITEMS: MenuServiceItem[] = [
  {
    id: 'hair-treatments-coloring',
    name: SALON_SERVICES[0],
    category: 'Hair',
    description:
      'Transform your look with custom hair coloring, balayage, highlights, and restorative keratin or protein hair treatments in Abu Dhabi. Visit our ladies salon in Taghreed Tower, Al Nahyan Zone 1, right beside Al Wahda Mall on Airport Road.',
  },
  {
    id: 'hair-cut',
    name: SALON_SERVICES[1],
    category: 'Hair',
    description:
      'Precision ladies haircuts, trims, and face-framing layers tailored to your hair texture. Experience expert styling at TRENZA Beauty center on Airport Road, Al Nahyan Zone 1, just steps from Al Wahda Mall, Abu Dhabi.',
  },
  {
    id: 'hairstyles',
    name: SALON_SERVICES[2],
    category: 'Hair',
    description:
      'Signature silk blowouts, soft waves, braids, and bridal or event updos designed to last in Abu Dhabi weather. Book your hairstyling session at our Al Nahyan Zone 1 salon inside Taghreed Tower beside Al Wahda Mall.',
  },
  {
    id: 'japanese-headspa',
    name: SALON_SERVICES[3],
    category: 'Spa & Wellness',
    description:
      'Unwind with an authentic Japanese headspa massage in Abu Dhabi featuring deep scalp detox, mist therapy, and neck-shoulder relief. Located conveniently on Airport Road in Taghreed Tower, Al Nahyan Zone 1, beside Al Wahda Mall.',
  },
  {
    id: 'nail-extensions',
    name: SALON_SERVICES[4],
    category: 'Nails & Lashes',
    description:
      'Flawless gel, BIAB, and acrylic nail extensions sculpted to your preferred shape and length. Enjoy luxury nail care in Al Nahyan Zone 1, Abu Dhabi, at Taghreed Tower right beside Al Wahda Mall.',
  },
  {
    id: 'nail-art',
    name: SALON_SERVICES[5],
    category: 'Nails & Lashes',
    description:
      'Trendy custom nail art including French tips, chrome glaze, cat-eye, and 3D designs by skilled nail artists. Discover the best nail salon on Airport Road, Al Nahyan Zone 1, next to Al Wahda Mall, Abu Dhabi.',
  },
  {
    id: 'eyelash-extensions',
    name: SALON_SERVICES[6],
    category: 'Nails & Lashes',
    description:
      'Featherweight classic, hybrid, and Russian volume eyelash extensions customized for your eye shape. Get long-lasting lash perfection at our beauty center in Taghreed Tower, beside Al Wahda Mall on Airport Road, Abu Dhabi.',
  },
  {
    id: 'facial-treatments',
    name: SALON_SERVICES[7],
    category: 'Skin & Beauty',
    description:
      'Deep cleansing, hydrating, and brightening facial treatments tailored to give your skin a healthy, radiant glow. Visit our skincare specialists in Al Nahyan Zone 1, Taghreed Tower, beside Al Wahda Mall, Abu Dhabi.',
  },
  {
    id: 'waxing',
    name: SALON_SERVICES[8],
    category: 'Skin & Beauty',
    description:
      'Hygienic, gentle hard and strip waxing services for smooth, soft skin using single-use applicators. Book full-body or targeted waxing on Airport Road, Al Nahyan Zone 1, right next to Al Wahda Mall in Abu Dhabi.',
  },
  {
    id: 'threading',
    name: SALON_SERVICES[9],
    category: 'Skin & Beauty',
    description:
      'Clean, symmetrical eyebrow shaping and gentle upper lip or full-face cotton threading for sensitive skin. Stop by TRENZA Beauty center in Taghreed Tower, Al Nahyan Zone 1, beside Al Wahda Mall, Abu Dhabi.',
  },
  {
    id: 'moroccan-bath',
    name: SALON_SERVICES[10],
    category: 'Spa & Wellness',
    description:
      'Rejuvenate with a traditional Moroccan bath (Hammam) in Abu Dhabi using authentic black soap, steam, kessa exfoliation, and nourishing masks. Relax in our private spa suite in Taghreed Tower, beside Al Wahda Mall.',
  },
  {
    id: 'massage',
    name: SALON_SERVICES[11],
    category: 'Spa & Wellness',
    description:
      'Restore balance with relaxing full-body, aromatherapy, or deep-tissue massage therapy tailored to relieve stress. Visit our ladies spa on Airport Road, Al Nahyan Zone 1, Taghreed Tower, right beside Al Wahda Mall, Abu Dhabi.',
  },
];

///////// Book Appointment Section Data /////////////
export const BOOKING_SERVICES = SALON_SERVICES;

export const BOOKING_STYLISTS = [
  'Any Available Stylist',
  'Perri Jonas (Hair Stylist)',
  'Airene Molly (Makeup Artist)',
  'Alexi Allen (Massage Specialist)',
  'Sofia Kelly (Massage Specialist)',
] as const;

export const BOOKING_TIME_SLOTS = [
  '10:00 AM',
  '12:00 PM',
  '02:00 PM',
  '04:00 PM',
  '06:00 PM',
  '08:00 PM',
] as const;

export const SALON_CONTACT = {
  brand: SALON_INFO.name,
  location: SALON_INFO.address,
  hours: 'Daily: 10:00 AM – 10:00 PM',
  whatsappNumber: WHATSAPP_NUMBER,
};

//////// // Contact Section Data /////////////
export const CONTACT_DETAILS = {
  eyebrow: 'GET IN TOUCH',
  title: 'CONTACT US',
  subtitle:
    'Questions about our hair, nail, lash, facial, or wellness services? Contact TRENZA by phone, email, or WhatsApp.',
  address: SALON_INFO.address,
  hours: 'Daily: 10:00 AM – 1:00 AM',
  phoneDisplay: SALON_INFO.mobileNumber,
  landlineNumber: SALON_INFO.landlineNumber,
  email: SALON_INFO.email,
  whatsappNumber: WHATSAPP_NUMBER,
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(SALON_INFO.address)}&output=embed`,
};


//////////// Price List Section Data /////////////
export interface PricePlanItem {
  name: string;
  price: string;
  note: string;
}

export interface PricePlanGroup {
  id: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  items: PricePlanItem[];
}

export const PRICE_PLANS: PricePlanGroup[] = [
  {
    id: 'hair-scalp',
    title: 'Hair & Scalp Studio',
    subtitle: 'Cuts, color, styling & Japanese head spa',
    items: [
      {
        name: 'Hair Cut',
        price: 'AED 85+',
        note: 'Precision cut, wash & finish',
      },
      {
        name: 'Hairstyles',
        price: 'AED 115+',
        note: 'Blowout, waves, braids & updos',
      },
      {
        name: 'Hair Treatments / Hair Coloring',
        price: 'AED 200+',
        note: 'Full color, highlights, keratin & repair',
      },
      {
        name: 'Japanese Headspa Massage',
        price: 'AED 250+',
        note: 'Deep scalp detox, steam & relaxation',
      },
    ],
  },
  {
    id: 'nails-lashes-skin',
    title: 'Nails, Lashes & Skin',
    subtitle: 'Extensions, artistry & radiant facials',
    featured: true,
    items: [
      {
        name: 'Nail Extensions',
        price: 'AED 150+',
        note: 'Full set gel, acrylic or BIAB',
      },
      {
        name: 'Nail Art',
        price: 'AED 10+',
        note: 'Per nail custom design, chrome & 3D',
      },
      {
        name: 'Eyelash Extensions',
        price: 'AED 150+',
        note: 'Classic, hybrid or Russian volume',
      },
      {
        name: 'Facial Treatments',
        price: 'AED 150+',
        note: 'Cleansing, hydrating & glow facials',
      },
    ],
  },
  {
    id: 'spa-body-care',
    title: 'Bath, Body & Grooming',
    subtitle: 'Traditional Moroccan bath, massage & hair removal',
    items: [
      {
        name: 'Threading',
        price: 'AED 20+',
        note: 'Brows, upper lip & full face',
      },
      {
        name: 'Waxing',
        price: 'AED 35+',
        note: 'Underarms, legs, arms & full body',
      },
      {
        name: 'Moroccan Bath',
        price: 'AED 250+',
        note: 'Black soap, steam, scrub & mask',
      },
      {
        name: 'Massage',
        price: 'AED 190+',
        note: 'Relaxing, aromatherapy & hot stone',
      },
    ],
  },
];


export {
  ALL_SALON_SERVICES,
  SALON_SERVICE_CATEGORIES,
  getRelatedServices,
  getServiceBySlug,
} from '@/app/services/servicesData';
export type {
  SalonServiceCategory,
  SalonServiceDetail,
} from '@/app/services/servicesData';