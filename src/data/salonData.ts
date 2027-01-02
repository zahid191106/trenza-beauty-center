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
  facebookUrl: 'https://www.facebook.com/share/1CxUbQHwuy/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/trenza.officials?gwpx=MmxiYzdnZXB5YWV2&utm_source=qr',
  tiktokUrl: 'https://www.tiktok.com/@trenza.official?_r=1&_t=ZS-9CZgkPyK4xw',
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
    image: '/images/services/nails.webp',
    imageAlt: 'Nail services at TRENZA Beauty Center',
  },
  {
    id: 'hair',
    title: 'HAIR',
    description: 'Hair treatments, coloring, cuts, and hairstyles.',
    image: '/images/services/hair.webp',
    imageAlt: 'Hair services at TRENZA Beauty Center',
  },
  {
    id: 'moroccan-bath-massage',
    title: 'MOROCCAN BATH & MASSAGE',
    description: 'Traditional Moroccan bath experiences and relaxing massage treatments.',
    image: '/images/services/massage.webp',
    imageAlt: 'Moroccan bath and massage services at TRENZA Beauty Center',
  },
  {
    id: 'facial',
    title: 'FACIAL',
    description: 'Cleansing, hydrating, and brightening facial treatments.',
    image: '/images/services/facial.webp',
    imageAlt: 'Facial treatment at TRENZA Beauty Center',
  },
  {
    id: 'eyebrows-micro-shading',
    title: 'EYEBROWS (MICRO-SHADING)',
    description: 'Soft, natural-looking micro-shading for defined and fuller eyebrows.',
    image: '/images/services/eyebrows-micro-shading.webp',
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
    id: 'love-joy',
    name: 'Love Joy',
    role: 'Senior Nail Technician',
    image: '/images/team/love-joy.webp',
    bio: 'Creates polished manicures, nail extensions, and custom nail art tailored to each client.',
  },
  {
    id: 'myla',
    name: 'Myla',
    role: 'Senior Hair Technician',
    image: '/images/team/myla.webp',
    bio: 'Specializes in modern haircuts, coloring, treatments, and occasion-ready hairstyles.',
  },
  {
    id: 'analyn',
    name: 'Analyn',
    role: 'Moroccan Bath and Junior Hair Technician',
    image: '/images/team/analyn.webp',
    bio: 'Provides rejuvenating Moroccan bath treatments and professional hair care services.',
  },
  {
    id: 'rasmiya',
    name: 'Rasmiya',
    role: 'Waxing and Threading Technician',
    image: '/images/team/rasmiya.webp',
    bio: 'Offers precise waxing and threading for smooth, clean, and naturally defined results.',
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
export interface SalonReview {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  date: string;
  service: string;
  stylist?: string;
  comment: string;
}

export const trenzaGoogleSummary = {
  businessName: 'Trenza Beauty Center Salon and Henna Lounge',
  rating: 4.4,
  totalReviews: 74,
  googleMapsUrl: 'https://google.com',
};

export const trenzaReviews: SalonReview[] = [
  {
    id: 'rev-1',
    name: 'Nikka Ila',
    avatarUrl: '/images/reviews/rev-1.webp',
    rating: 5,
    date: '2 months ago',
    service: 'Salon & Beauty Care',
    comment:
      'I had such a wonderful experience at Trenza Beauty Center! ❤️ The staff were very friendly, welcoming, and professional. I really appreciate how they made me feel comfortable and well taken care of throughout my visit.',
  },
  {
    id: 'rev-2',
    name: 'Aileen Almadin',
    avatarUrl: '/images/reviews/rev-2.webp',
    rating: 5,
    date: 'a month ago',
    service: 'Nail Art & Ambiance',
    comment:
      'Had such a wonderful experience here! The salon was super clean, the ambiance was totally perfect for me and relaxing, and it has a great vibe! The technician who made my nail art did an amazing job!',
  },
  {
    id: 'rev-3',
    name: 'Hanane El Jebary',
    avatarUrl: '/images/reviews/rev-3.webp',
    rating: 5,
    date: 'a month ago',
    service: 'Full Salon Service',
    comment:
      'The salon mashallah has good service and a very clean environment. Everyone is professional from reception to staff. I recommend this salon.',
  },
  {
    id: 'rev-4',
    name: 'Shreejana Sagar Shrestha',
    avatarUrl: '/images/reviews/rev-4.webp',
    rating: 5,
    date: 'a month ago',
    service: 'Eyebrow Threading',
    comment:
      'This was my first visit and the staff doing my eyebrows was very excellent and well behaved ♥️ She is very kind and cooperative—every staff member is good ♥️ Thank you for the good service!',
  },
  {
    id: 'rev-5',
    name: 'Jodi Ahmed',
    avatarUrl: '/images/reviews/rev-5.webp',
    rating: 5,
    date: '5 months ago',
    service: 'Hair Protein Treatment',
    comment:
      'One of the best salons in Abu Dhabi. Honestly, the cleanliness and attention to detail are outstanding. I tried their hair protein treatment, and it was amazing—the work was superb, and their prices are very reasonable.',
  },
  {
    id: 'rev-6',
    name: 'Noam Omar',
    avatarUrl: '/images/reviews/rev-6.webp',
    rating: 5,
    date: '7 months ago',
    service: 'Hair Coloring & Nails',
    stylist: 'Fatima',
    comment:
      "Honestly, I went to their salon and their work was excellent. Fatima, the Moroccan hairdresser, did my hair coloring there. I'm very happy with their work, cleanliness, and hospitality.",
  },
  {
    id: 'rev-7',
    name: 'Asma Lallam',
    avatarUrl: '/images/reviews/rev-7.webp',
    rating: 5,
    date: '7 months ago',
    service: 'Hair Mask & Treatment',
    stylist: 'Azziza & Fatma',
    comment:
      'It was an amazing experience! I did a hair mask and the result was wonderful. The service was excellent, especially Azziza and Fatma—they were so kind and very professional.',
  },
  {
    id: 'rev-8',
    name: 'Noora Ahmed',
    avatarUrl: '/images/reviews/rev-8.webp',
    rating: 5,
    date: '6 months ago',
    service: 'Hairstyle & Henna Makeup',
    comment:
      'Good experience, I loved my hairstyle and the makeup for my friend’s henna. Thank you! 🤍🤍',
  },
  {
    id: 'rev-9',
    name: 'Feryal Hamadeh',
    avatarUrl: '/images/reviews/rev-9.webp',
    rating: 5,
    date: 'a year ago',
    service: 'Haircut, Coloring & Blow-Dry',
    stylist: 'Nouzha',
    comment:
      'The salon was exceptionally well-maintained and clean. I especially want to mention the wonderful work of Ms. Nouzha, who does amazing haircuts, coloring, and blow-dries. Highly recommended!',
  },
  {
    id: 'rev-10',
    name: 'Naglaa Abdo',
    avatarUrl: '/images/reviews/rev-10.webp',
    rating: 5,
    date: 'a year ago',
    service: 'Moroccan Bath & Hair Treatment',
    comment:
      'Honestly, the experience was great, the reception was wonderful, and the Moroccan bath was amazing. The hair treatment was also great—a fantastic experience!',
  },
  {
    id: 'rev-11',
    name: 'Karima Chaouqi',
    avatarUrl: '/images/reviews/rev-11.webp',
    rating: 5,
    date: '11 months ago',
    service: 'Moroccan Bath',
    stylist: 'Karima',
    comment:
      'The salon is very nice and the Moroccan bath is amazing, especially with Karima and the reception being very helpful. I highly recommend you go.',
  },
  {
    id: 'rev-12',
    name: 'Dhabiya Al Hajeri',
    avatarUrl: '/images/reviews/rev-12.webp',
    rating: 5,
    date: 'a year ago',
    service: 'Moroccan Bath',
    comment:
      'The best Moroccan bath, with dedicated and conscientious service! 💫✨🤍',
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
      'Discover how Abu Dhabi’s climate affects your hair and skin, plus gentle salon rituals and everyday habits that support natural radiance.',
    authorName: 'Love Joy',
    authorAvatar: '/images/team/love-joy.webp',
    image: '/images/shop-1.webp',
    imageAlt: 'Natural facial beauty treatment at TRENZA Beauty center',
    href: '/blog/beauty-is-natural',
  },
  {
    id: 'skin-care-routine',
    title: 'SKIN CARE ROUTINE',
    excerpt:
      'TRENZA Beauty center provides a variety of beauty services that will help you feel and appear your best. Our services range from hair care products and styling to makeup.',
    authorName: 'Myla',
    authorAvatar: '/images/team/myla.webp',
    image: '/images/shop-2.webp',
    imageAlt: 'Woman with facial mask during skin care routine',
    href: '#blog-skin-care-routine',
  },
  {
    id: 'make-up-is-beauty',
    title: 'MAKE UP IS BEAUTY',
    excerpt:
      'TRENZA Beauty center provides a variety of beauty services that will help you feel and appear your best. Our services range from hair care products and styling to makeup.',
    authorName: 'Analyn',
    authorAvatar: '/images/team/analyn.webp',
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
  'Love Joy (Senior Nail Technician)',
  'Myla (Senior Hair Technician)',
  'Analyn (Moroccan Bath and Junior Hair Technician)',
  'Rasmiya (Waxing and Threading Technician)',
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
  facebookUrl: SALON_INFO.facebookUrl,
  instagramUrl: SALON_INFO.instagramUrl,
  tiktokUrl: SALON_INFO.tiktokUrl,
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
    id: 'haircuts-styling',
    title: 'HAIRCUTS & STYLING',
    subtitle: 'Cuts, wash, blow-dry & event styling',
    items: [
      {
        name: 'Hair Wash',
        price: 'AED 30',
        note: '',
      },
      {
        name: 'Hair Trim',
        price: 'AED 50',
        note: '',
      },
      {
        name: 'Blow-Dry',
        price: 'AED 75',
        note: '',
      },
      {
        name: 'Wash & Blow-Dry',
        price: 'AED 100+',
        note: '',
      },
      {
        name: 'Hair Fair / Curly / Wavy',
        price: 'AED 100',
        note: '',
      },
      {
        name: 'Haircut & Wash (Short–Med / Long)',
        price: 'AED 140–160',
        note: '',
      },
      {
        name: 'Haircut / Hair Style',
        price: 'AED 150',
        note: '',
      },
      {
        name: 'Wash & Hair Mask Blow-Dry',
        price: 'AED 170–200',
        note: '',
      },
      {
        name: 'VIP Styling (Updo / Waves / Event)',
        price: 'AED 250–400',
        note: '',
      },
    ],
  },
  {
    id: 'coloring-balayage',
    title: 'COLORING & BALAYAGE',
    subtitle: 'Root touch-ups, gloss & dimensional color',
    featured: true,
    items: [
      {
        name: 'Root Touch-Up (Up to 2 inches)',
        price: 'AED 120–150',
        note: '',
      },
      {
        name: 'Toner / Gloss Refresher',
        price: 'AED 150',
        note: '',
      },
      {
        name: 'Full Head Single Color (Short–Medium)',
        price: 'AED 300',
        note: '',
      },
      {
        name: 'Full Head Single Color (Long–Thick)',
        price: 'AED 350',
        note: '',
      },
      {
        name: 'Full Balayage / Ombré / Highlights',
        price: 'AED 500–850',
        note: '',
      },
    ],
  },
  {
    id: 'treatments-korean-head-spa',
    title: 'TREATMENTS & KOREAN HEAD SPA',
    subtitle: 'Keratin, Botox & Korean scalp therapy',
    items: [
      {
        name: 'Head-Hair Korean Spa (30 mins)',
        price: 'AED 70',
        note: '',
      },
      {
        name: 'Head-Hair Korean Spa (1 hour)',
        price: 'AED 130',
        note: '',
      },
      {
        name: 'Olaplex / Deep Conditioning Add-On',
        price: 'AED 100–150',
        note: '',
      },
      {
        name: 'Hair Botox / Caviar Repair',
        price: 'AED 400–800',
        note: '',
      },
      {
        name: 'Protein / Keratin (Short–Medium)',
        price: 'AED 600',
        note: '',
      },
      {
        name: 'Protein / Keratin (Long–Thick)',
        price: 'AED 600+',
        note: '',
      },
    ],
  },
  {
    id: 'moroccan-bath',
    title: 'MOROCCAN BATH',
    subtitle: 'Traditional Hammam & herbal body rituals',
    items: [
      {
        name: 'Basic Moroccan Bath with Scrub',
        price: 'AED 120',
        note: '',
      },
      {
        name: 'Basic Moroccan Bath (Scrub & Herbal)',
        price: 'AED 150',
        note: '',
      },
      {
        name: 'Royal Moroccan Bath',
        price: 'AED 300',
        note: '',
      },
    ],
  },
  {
    id: 'massage-therapy',
    title: 'MASSAGE THERAPY',
    subtitle: 'Relaxing, deep-tissue & hot stone sessions',
    items: [
      {
        name: 'Back / Head & Shoulder (30 mins)',
        price: 'AED 75',
        note: '',
      },
      {
        name: 'Swedish Massage (1 hr / 90 mins)',
        price: 'AED 130–150',
        note: '',
      },
      {
        name: 'Thai Massage (1 hr / 90 mins)',
        price: 'AED 150–180',
        note: '',
      },
      {
        name: 'Wood Massage (1 hour)',
        price: 'AED 160',
        note: '',
      },
      {
        name: 'Swedish & Hot Stone (1 hr / 90 mins)',
        price: 'AED 160–200',
        note: '',
      },
    ],
  },
  {
    id: 'threading-waxing',
    title: 'THREADING & WAXING',
    subtitle: 'Precision facial threading & smooth waxing',
    items: [
      {
        name: 'Eyebrow / Upper Lip / Chin Threading',
        price: 'AED 20–25',
        note: '',
      },
      {
        name: 'Eyebrow Tint (AED 25) / Bleach (AED 20)',
        price: 'AED 20–25',
        note: '',
      },
      {
        name: 'Full Face Threading (AED 60) / Bleach (AED 50)',
        price: 'AED 50–60',
        note: '',
      },
      {
        name: 'Underarm / Half Hands Waxing',
        price: 'AED 30',
        note: '',
      },
      {
        name: 'Full Hands (AED 40) / Half Legs (AED 50)',
        price: 'AED 40–50',
        note: '',
      },
      {
        name: 'Full Legs (AED 70) / Full Body (AED 250)',
        price: 'AED 70–250',
        note: '',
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