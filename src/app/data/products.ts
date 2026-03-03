export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Hair Care' | 'Skin Care' | 'Tools';
  concerns: string[];
  ingredientFree: string[];
  description: string;
  keyIngredients: string[];
  howToUse: string;
  image: string;
}

export const products: Product[] = [
  {
    id: 'silk-repair-shampoo',
    name: 'Silk Repair Shampoo',
    price: 48,
    category: 'Hair Care',
    concerns: ['Damaged Hair', 'Dryness', 'Frizz'],
    ingredientFree: ['Sulfates', 'Parabens'],
    description: 'A luxurious shampoo infused with silk proteins to restore and strengthen damaged hair, leaving it silky smooth and radiant.',
    keyIngredients: ['Hydrolyzed Silk Protein', 'Argan Oil', 'Vitamin E', 'Panthenol'],
    howToUse: 'Apply to wet hair, massage gently into scalp and hair. Rinse thoroughly. For best results, follow with conditioner.',
    image: 'https://images.unsplash.com/photo-1610109790326-9a21dfe969b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaGFtcG9vJTIwYm90dGxlJTIwZ29sZHxlbnwxfHx8fDE3NzIzNjkzMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '24k-glow-serum',
    name: '24K Glow Serum',
    price: 125,
    category: 'Skin Care',
    concerns: ['Dullness', 'Fine Lines', 'Aging'],
    ingredientFree: ['Parabens', 'Artificial Fragrance'],
    description: 'An opulent face serum with 24K gold flakes that illuminates skin, reduces fine lines, and promotes a youthful, radiant glow.',
    keyIngredients: ['24K Gold Flakes', 'Hyaluronic Acid', 'Vitamin C', 'Rose Extract'],
    howToUse: 'After cleansing, apply 2-3 drops to face and neck. Gently massage until absorbed. Use morning and evening.',
    image: 'https://images.unsplash.com/photo-1610109790326-9a21dfe969b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZXJ1bSUyMGdvbGQlMjBib3R0bGV8ZW58MXx8fHwxNzcyNDUwMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'hydration-elixir-mask',
    name: 'Hydration Elixir Mask',
    price: 65,
    category: 'Skin Care',
    concerns: ['Dryness', 'Dehydration', 'Dullness'],
    ingredientFree: ['Sulfates', 'Parabens', 'Phthalates'],
    description: 'An intensive overnight mask that deeply hydrates and replenishes skin moisture levels for a plump, dewy complexion.',
    keyIngredients: ['Hyaluronic Acid', 'Ceramides', 'Squalane', 'Niacinamide'],
    howToUse: 'Apply a generous layer to clean skin before bed. Leave on overnight. Rinse with lukewarm water in the morning.',
    image: 'https://images.unsplash.com/photo-1768235146417-4ccc5befad83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIwbWFzayUyMGphciUyMHNraW5jYXJlfGVufDF8fHx8MTc3MjQ1MDA2M3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'botanical-scalp-oil',
    name: 'Botanical Scalp Oil',
    price: 52,
    category: 'Hair Care',
    concerns: ['Dry Scalp', 'Hair Growth', 'Itchiness'],
    ingredientFree: ['Silicones', 'Mineral Oil'],
    description: 'A nourishing blend of botanical oils that soothes the scalp, promotes healthy hair growth, and adds natural shine.',
    keyIngredients: ['Rosemary Oil', 'Jojoba Oil', 'Peppermint Oil', 'Tea Tree Oil'],
    howToUse: 'Apply directly to scalp and massage in circular motions. Leave for 30 minutes or overnight. Shampoo as usual.',
    image: 'https://images.unsplash.com/photo-1608571424634-58ae03e6edcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3RhbmljYWwlMjBvaWwlMjBkcm9wcGVyJTIwYm90dGxlfGVufDF8fHx8MTc3MjQ1MDA2NHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'vitamin-c-brightening-cream',
    name: 'Vitamin C Brightening Cream',
    price: 78,
    category: 'Skin Care',
    concerns: ['Dark Spots', 'Uneven Tone', 'Dullness'],
    ingredientFree: ['Parabens', 'Synthetic Fragrance'],
    description: 'A potent brightening cream enriched with stabilized Vitamin C to fade dark spots and reveal luminous, even-toned skin.',
    keyIngredients: ['Vitamin C (15%)', 'Kojic Acid', 'Licorice Extract', 'Alpha Arbutin'],
    howToUse: 'Apply a small amount to cleansed face, focusing on areas with dark spots. Use daily with SPF protection.',
    image: 'https://images.unsplash.com/photo-1668440241182-b9c93a5b6a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwYyUyMGNyZWFtJTIwamFyfGVufDF8fHx8MTc3MjQ1MDA2NHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'anti-acne-clearing-gel',
    name: 'Anti-Acne Clearing Gel',
    price: 42,
    category: 'Skin Care',
    concerns: ['Acne', 'Breakouts', 'Oiliness'],
    ingredientFree: ['Parabens', 'Sulfates', 'Alcohol'],
    description: 'A fast-acting gel treatment that targets acne, reduces inflammation, and prevents future breakouts without drying skin.',
    keyIngredients: ['Salicylic Acid (2%)', 'Niacinamide', 'Tea Tree Oil', 'Zinc PCA'],
    howToUse: 'Apply a thin layer to affected areas after cleansing. Can be used as a spot treatment or all-over. Use 1-2 times daily.',
    image: 'https://images.unsplash.com/photo-1760488029475-41ff1eaa904b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGdlbCUyMHR1YmUlMjBjbGVhcnxlbnwxfHx8fDE3NzI0NTAwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'rose-quartz-facial-roller',
    name: 'Rose Quartz Facial Roller',
    price: 35,
    category: 'Tools',
    concerns: ['Puffiness', 'Circulation', 'Product Absorption'],
    ingredientFree: [],
    description: 'A genuine rose quartz facial roller that promotes lymphatic drainage, reduces puffiness, and enhances product absorption.',
    keyIngredients: ['100% Natural Rose Quartz', 'Stainless Steel Frame'],
    howToUse: 'Roll outward and upward on clean skin. Use the larger end for cheeks and forehead, smaller end for under eyes. Chill for extra de-puffing.',
    image: 'https://images.unsplash.com/photo-1600428853876-fb5a850b444f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3NlJTIwcXVhcnR6JTIwZmFjaWFsJTIwcm9sbGVyfGVufDF8fHx8MTc3MjQ1MDA2NXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'luxury-hair-mask',
    name: 'Luxury Hair Mask',
    price: 68,
    category: 'Hair Care',
    concerns: ['Damaged Hair', 'Dryness', 'Split Ends'],
    ingredientFree: ['Sulfates', 'Parabens', 'Silicones'],
    description: 'An intensive weekly treatment that deeply nourishes and repairs hair from root to tip, restoring softness and shine.',
    keyIngredients: ['Keratin', 'Argan Oil', 'Shea Butter', 'Coconut Oil'],
    howToUse: 'After shampooing, apply generously to damp hair. Leave for 10-15 minutes. Rinse thoroughly. Use weekly for best results.',
    image: 'https://images.unsplash.com/photo-1763088160091-1c3dbb0d8bf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYWlyJTIwbWFzayUyMGphcnxlbnwxfHx8fDE3NzI0NTAwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

export const categories = ['All', 'Hair Care', 'Skin Care', 'Tools'];

export const concerns = [
  'Damaged Hair',
  'Dryness',
  'Frizz',
  'Dullness',
  'Fine Lines',
  'Aging',
  'Dehydration',
  'Dry Scalp',
  'Hair Growth',
  'Itchiness',
  'Dark Spots',
  'Uneven Tone',
  'Acne',
  'Breakouts',
  'Oiliness',
  'Puffiness',
  'Circulation',
  'Split Ends',
];

export const ingredientFreeOptions = [
  'Sulfates',
  'Parabens',
  'Silicones',
  'Phthalates',
  'Mineral Oil',
  'Artificial Fragrance',
  'Synthetic Fragrance',
  'Alcohol',
];