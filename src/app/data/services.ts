export interface Service {
  id: string;
  name: string;
  duration: string;
  price: number;
  shortDescription: string;
  description: string;
  categories: string[];
  benefits: string[];
  whatToExpect: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: 'radiant-glow-facial',
    name: 'Radiant Glow Facial',
    duration: '60 minutes',
    price: 185,
    shortDescription: 'Illuminate your complexion with our signature brightening facial that reveals your natural radiance.',
    description: 'Our Radiant Glow Facial is a luxurious treatment designed to revitalize dull, tired skin and restore your natural luminosity. Using a combination of vitamin C-infused serums, gentle exfoliation, and nourishing masks, this treatment brightens, smooths, and energizes your complexion for an instant glow.',
    categories: ['Facial', 'Brightening', 'Anti-Aging'],
    benefits: [
      'Brightens and evens skin tone',
      'Reduces appearance of dark spots and hyperpigmentation',
      'Boosts collagen production',
      'Hydrates and plumps the skin',
      'Leaves skin with a luminous, healthy glow'
    ],
    whatToExpect: [
      'Deep cleansing to remove impurities',
      'Gentle enzymatic exfoliation',
      'Customized vitamin C serum application',
      'Relaxing facial massage',
      'Illuminating mask treatment',
      'Moisturizer and SPF protection'
    ],
    image: 'https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYWNpYWwlMjBzcGElMjB0cmVhdG1lbnR8ZW58MXx8fHwxNzcyNDUzNDUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'golden-radiance-therapy',
    name: 'Golden Radiance Therapy',
    duration: '120 minutes',
    price: 520,
    shortDescription: 'Luxurious 24k gold-infused therapy that restores luminosity and lifts the skin for a youthful glow.',
    description: 'Experience the pinnacle of luxury skincare with our Golden Radiance Therapy. This exclusive treatment combines 24K gold particles with powerful anti-aging ingredients to stimulate cellular renewal, improve elasticity, and create a radiant, lifted complexion. The gold enhances absorption of nutrients while providing anti-inflammatory benefits for truly transformative results.',
    categories: ['Facial', 'Anti-Aging', 'Luxury'],
    benefits: [
      'Reduces fine lines and deep wrinkles',
      'Lifts and firms sagging skin',
      'Enhances skin radiance and luminosity',
      'Improves blood circulation',
      'Provides deep hydration and nourishment'
    ],
    whatToExpect: [
      'Luxurious double cleanse',
      'Gentle exfoliation prep',
      '24K gold serum infusion',
      'Therapeutic facial massage',
      'Gold leaf mask application',
      'LED light therapy enhancement',
      'Finishing serums and moisturizer'
    ],
    image: 'https://images.unsplash.com/photo-1758297679736-2e6ff92d2021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNwYSUyMGJhdGglMjBnb2xkZW4lMjBsdXh1cnl8ZW58MXx8fHwxNzcyMzkxNjQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'rose-quartz-renewal',
    name: 'Rose Quartz Renewal',
    duration: '75 minutes',
    price: 295,
    shortDescription: 'A cooling crystal massage paired with rare botanical extracts to soothe, sculpt, and rejuvenate.',
    description: 'The Rose Quartz Renewal is a holistic facial experience that combines the healing properties of rose quartz crystals with potent botanical ingredients. This treatment uses cooling crystal massage techniques to reduce puffiness, sculpt facial contours, and promote lymphatic drainage while rare plant extracts nourish and rejuvenate your skin.',
    categories: ['Facial', 'Sculpting', 'Wellness'],
    benefits: [
      'Reduces facial puffiness and inflammation',
      'Sculpts and defines facial contours',
      'Promotes lymphatic drainage',
      'Calms and soothes sensitive skin',
      'Enhances natural radiance and glow'
    ],
    whatToExpect: [
      'Gentle cleansing ritual',
      'Rose quartz crystal massage',
      'Cooling eye treatment',
      'Botanical serum application',
      'Rejuvenating mask with rose extracts',
      'Facial acupressure points activation',
      'Hydrating finishing treatment'
    ],
    image: 'https://images.unsplash.com/photo-1707812343087-c9ff9e5abb43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMGhhaXIlMjB0cmVhdG1lbnQlMjBzYWxvbnxlbnwxfHx8fDE3NzIzOTE2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'hydrating-hair-ritual',
    name: 'Hydrating Hair Ritual',
    duration: '90 minutes',
    price: 220,
    shortDescription: 'A deeply nourishing hair treatment that restores moisture, shine, and vitality to dry, damaged locks.',
    description: 'Transform your hair with our luxurious Hydrating Hair Ritual. This intensive treatment combines premium botanical oils, proteins, and moisture-binding ingredients to deeply nourish each strand from root to tip. Perfect for revitalizing dry, chemically-treated, or heat-damaged hair.',
    categories: ['Hair', 'Hydration', 'Repair'],
    benefits: [
      'Deeply moisturizes and repairs damaged hair',
      'Restores natural shine and softness',
      'Strengthens hair from within',
      'Reduces frizz and flyaways',
      'Improves hair manageability and texture'
    ],
    whatToExpect: [
      'Scalp analysis and consultation',
      'Gentle clarifying shampoo',
      'Deep conditioning mask application',
      'Relaxing scalp and neck massage',
      'Steam treatment for maximum absorption',
      'Blow-dry and styling'
    ],
    image: 'https://images.unsplash.com/photo-1717160675332-1a8d1080ae3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3BhJTIwdHJlYXRtZW50JTIwcml0dWFsfGVufDF8fHx8MTc3MjQ1MzQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'gold-collagen-therapy',
    name: 'Gold Collagen Therapy',
    duration: '75 minutes',
    price: 295,
    shortDescription: 'An opulent anti-aging treatment infused with 24K gold and collagen to lift, firm, and rejuvenate.',
    description: 'Experience the ultimate in luxury skincare with our Gold Collagen Therapy. This exclusive treatment harnesses the power of 24K gold particles and marine collagen to stimulate cellular regeneration, improve elasticity, and reduce the visible signs of aging. Perfect for special occasions or maintaining a youthful complexion.',
    categories: ['Facial', 'Anti-Aging', 'Luxury'],
    benefits: [
      'Reduces fine lines and wrinkles',
      'Lifts and firms sagging skin',
      'Improves skin elasticity and tone',
      'Provides intense hydration',
      'Creates a luminous, youthful glow'
    ],
    whatToExpect: [
      'Double cleanse and exfoliation',
      '24K gold serum application',
      'Marine collagen mask treatment',
      'Lymphatic drainage massage',
      'LED light therapy',
      'Luxury finishing products'
    ],
    image: 'https://images.unsplash.com/photo-1763930286396-51eb06f6f23a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwY29sbGFnZW4lMjB0aGVyYXB5fGVufDF8fHx8MTc3MjQ1MzQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'acne-clarity-treatment',
    name: 'Acne Clarity Treatment',
    duration: '60 minutes',
    price: 165,
    shortDescription: 'A targeted treatment to clear congested pores, reduce inflammation, and prevent future breakouts.',
    description: 'Our Acne Clarity Treatment is specifically designed to address acne-prone skin with a gentle yet effective approach. Using professional-grade ingredients like salicylic acid, niacinamide, and tea tree oil, this treatment purifies pores, calms inflammation, and promotes clearer, healthier skin.',
    categories: ['Facial', 'Acne', 'Clarifying'],
    benefits: [
      'Deep cleanses and unclogs pores',
      'Reduces active breakouts and inflammation',
      'Controls excess oil production',
      'Fades post-acne marks and scarring',
      'Prevents future breakouts'
    ],
    whatToExpect: [
      'Thorough skin analysis',
      'Deep pore cleansing',
      'Professional extractions (if needed)',
      'Clarifying treatment serum',
      'Soothing antibacterial mask',
      'Oil-free moisturizer and spot treatment'
    ],
    image: 'https://images.unsplash.com/photo-1591148782739-5bc858f02748?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY25lJTIwZmFjaWFsJTIwdHJlYXRtZW50fGVufDF8fHx8MTc3MjQ1MzQ1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'diamond-microdermabrasion',
    name: 'Diamond Microdermabrasion',
    duration: '45 minutes',
    price: 175,
    shortDescription: 'Advanced exfoliation treatment that reveals smoother, younger-looking skin with diamond-tip technology.',
    description: 'Diamond Microdermabrasion is a non-invasive resurfacing treatment that uses diamond-tipped wands to gently exfoliate the top layer of skin. This advanced technique removes dead skin cells, stimulates collagen production, and reveals a fresh, radiant complexion. Ideal for reducing fine lines, sun damage, and uneven texture.',
    categories: ['Facial', 'Exfoliation', 'Anti-Aging'],
    benefits: [
      'Smooths fine lines and wrinkles',
      'Improves skin texture and tone',
      'Reduces hyperpigmentation and sun damage',
      'Minimizes pore size',
      'Enhances product absorption'
    ],
    whatToExpect: [
      'Skin consultation and prep',
      'Diamond-tip microdermabrasion treatment',
      'Targeted areas including face, neck, or décolleté',
      'Soothing serum application',
      'Hydrating mask',
      'SPF protection and aftercare advice'
    ],
    image: 'https://images.unsplash.com/photo-1557324796-77811a40fdf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb2Rlcm1hYnJhc2lvbiUyMHNraW5jYXJlfGVufDF8fHx8MTc3MjQ1MzQ1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  },
  {
    id: 'silk-hair-botox',
    name: 'Silk Hair Botox',
    duration: '120 minutes',
    price: 350,
    shortDescription: 'Revolutionary hair rejuvenation treatment that fills in damaged fibers for silky, frizz-free perfection.',
    description: 'Silk Hair Botox is an intensive restorative treatment that works deep within the hair shaft to repair damage from the inside out. Using a proprietary blend of proteins, amino acids, and vitamins, this treatment fills in broken bonds, seals the cuticle, and creates a protective layer for lasting smoothness and shine.',
    categories: ['Hair', 'Repair', 'Luxury'],
    benefits: [
      'Eliminates frizz for up to 4 months',
      'Repairs chemically damaged hair',
      'Adds incredible shine and smoothness',
      'Reduces styling time',
      'Safe for all hair types, including color-treated'
    ],
    whatToExpect: [
      'Hair assessment and strand test',
      'Deep cleansing shampoo',
      'Botox treatment application',
      'Processing time with heat activation',
      'Thorough rinse and conditioning',
      'Professional blow-dry and flat iron seal'
    ],
    image: 'https://images.unsplash.com/photo-1637777277337-f114350fb088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwYm90b3glMjB0cmVhdG1lbnQlMjBzYWxvbnxlbnwxfHx8fDE3NzI0NTA3Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=web&utm_medium=referral'
  }
];