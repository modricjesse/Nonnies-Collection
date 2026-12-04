export type DepartmentSlug =
  | 'skincare'
  | 'hair-attachments'
  | 'hair-care'
  | 'makeup-nails'
  | 'fragrances'
  | 'daily-essentials';

export interface StorePhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  section: string;
}

export interface DepartmentInfo {
  slug: DepartmentSlug;
  route: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accentHex: string;
  surfaceTint: string;
  heroPhoto: string;
  heroAlt: string;
  highlights: string[];
  advisorPrompt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  department: DepartmentSlug;
  subCategory: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  shortDesc: string;
  description: string;
  bestFor: string[];
  keyBenefits: string[];
  howToUse: string;
  variants: string[];
  availability: 'In Stock' | 'Popular Pick' | 'New Shelf Arrival';
  featured?: boolean;
  shelfLocation: string;
}

export interface NigeriaZone {
  id: string;
  name: string;
  flagship?: boolean;
  states: string[];
  keyCities: { name: string; searchQuery: string }[];
  deliveryPhase: string;
  beautyFocus: string;
}

export interface AdPlatform {
  id: string;
  name: string;
  category: 'Nigerian Marketplace' | 'Lifestyle Media' | 'Social Broadcast' | 'Local Discovery';
  reachLabel: string;
  bestZones: string;
  submitUrl: string;
  description: string;
  recommendedAdHeadline: string;
  recommendedAdCopy: string;
}

export const STORE_INFO = {
  name: 'Nonnies Collection',
  tagline: 'Your Everyday Glow, Hair & Beauty Destination in Nigeria',
  address: 'No 4 Chime Avenue, New Haven, Enugu, Enugu State, Nigeria',
  shortAddress: 'No 4 Chime Avenue, New Haven, Enugu',
  landmark: 'New Haven, Enugu North — along Chime Avenue, Enugu State',
  country: 'Nigeria',
  hours: 'Monday – Saturday, 8:30 AM – 7:30 PM WAT',
  sundayHours: 'Sunday, 1:00 PM – 6:30 PM WAT',
  phoneDisplay: 'Visit No 4 Chime Avenue, New Haven, Enugu or Enquire via Beauty Bag',
  pricingNote: 'In-store tags available now · Online price tags coming soon',
};

export const STORE_PHOTOS: StorePhoto[] = [
  {
    id: 'photo-storefront-wide',
    src: '/assets/aistudio/1004345594_17ad954e.jpg',
    title: 'Welcome to Nonnies Collection, New Haven, Enugu',
    caption: 'Our vibrant storefront at No 4 Chime Avenue, New Haven with colorful bath towels, Nivea skincare showcases, and fully stocked beauty counters.',
    section: 'Storefront Entrance',
  },
  {
    id: 'photo-skincare-relaxers',
    src: '/assets/aistudio/1004345428_363f3f28.jpg',
    title: 'Body Washes, Relaxers & Hair Styling Wall',
    caption: 'White Care, Fruiser Goat’s Milk, St. Ives, Dove, Cosmo body washes alongside Mega Growth, ORS Olive Oil relaxers, African Black Soap, and edge waxes.',
    section: 'Skincare & Hair Care Wall',
  },
  {
    id: 'photo-attachments-wall',
    src: '/assets/aistudio/1004345422_ba162e6c.jpg',
    title: 'Braiding Attachments & Extensions Wall',
    caption: 'Floor-to-ceiling packs of Darling Superstar 82" 100% Kanekalon, Lush Hair, and Rosemary extensions in rich black, ginger, burgundy, and honey-brown shades.',
    section: 'Wigs & Attachments Zone',
  },
  {
    id: 'photo-pads-crochet',
    src: '/assets/aistudio/1004345443_d38976df.jpg',
    title: 'Sanitary Care, Crochet Braids & Treatment Sachets',
    caption: 'Molped, Besense, Softcare, and My Girl sanitary pads paired with Mega Growth & Lush sachets, X-Pression hair, Boho curls, and faux locs.',
    section: 'Daily Hygiene & Crochet Rack',
  },
  {
    id: 'photo-sebamed-perfumes',
    src: '/assets/aistudio/1004345418_9c9fb544.jpg',
    title: 'Dermatological Skincare & Signature Fragrances',
    caption: 'Authentic Sebamed pH 5.5 sensitive skin range displayed in our glass cabinet above 24K White Oud, Riggs London Dynamo, Imperio Way, and fine mists.',
    section: 'Glass Beauty Cabinet',
  },
  {
    id: 'photo-fragrance-closeup',
    src: '/assets/aistudio/1004345424_cbd45991.jpg',
    title: 'Sebamed & Luxury Perfume Showcase',
    caption: 'Closer view of Baby Sebamed Body Milk, Liquid Face & Body Wash, Smart 827, Burhan, Lovely, and concentrated pure oil perfumes.',
    section: 'Perfume & Sebamed Counter',
  },
  {
    id: 'photo-makeup-counter',
    src: '/assets/aistudio/1004345426_5389c92f.jpg',
    title: 'Makeup, Nail Art, Roll-Ons & Oral Care Counter',
    caption: 'Romantic May 24hr Matte Lipsticks, Gel Polish, Nail Art Tips, Clere & Velvet Love body mists, 48-hour roll-ons, and family oral care favorites.',
    section: 'Beauty & Daily Essentials Counter',
  },
  {
    id: 'photo-storefront-angle',
    src: '/assets/aistudio/1004345595_35944e76.jpg',
    title: 'Inside the New Haven, Enugu Boutique',
    caption: 'Warm, approachable neighbourhood service stocked from floor to ceiling with genuine everyday beauty essentials for Nigerian women and families.',
    section: 'Boutique View',
  },
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    slug: 'skincare',
    route: '/skincare',
    name: 'Skincare & Body Care',
    shortName: 'Skincare',
    tagline: 'Radiant, nourished skin for the Nigerian climate',
    description:
      'From dermatologist-trusted Sebamed pH 5.5 for delicate and sensitive skin to St. Ives scrubs, Dove 0%, Fruiser Goat’s Milk, White Care, and raw African Black Soap.',
    accentHex: '#C81E68',
    surfaceTint: '#FDF1F5',
    heroPhoto: '/assets/aistudio/1004345424_cbd45991.jpg',
    heroAlt: 'Sebamed pH 5.5 skincare cabinet at Nonnies Collection',
    highlights: ['Sebamed pH 5.5 Adult & Baby', 'Exfoliating & Brightening Washes', 'Raw African Black Soap'],
    advisorPrompt: 'Help me compare Sebamed Liquid Face & Body Wash, Dove 0%, and St. Ives for glowing skin in Nigeria.',
  },
  {
    slug: 'hair-attachments',
    route: '/hair-attachments',
    name: 'Wigs, Braids & Attachments',
    shortName: 'Hair & Wigs',
    tagline: 'Crown-ready lengths, curls, and vibrant shades',
    description:
      'Authentic Darling Superstar 82" Kanekalon braiding hair, X-Pression Collection, Lush Hair, Adorable Bouncy Curl, Boho crochet waves, faux locs, and everyday wigs.',
    accentHex: '#7A1C54',
    surfaceTint: '#F9EFF5',
    heroPhoto: '/assets/aistudio/1004345422_ba162e6c.jpg',
    heroAlt: 'Wall of Darling Superstar, Lush, and Rosemary braiding attachments at Nonnies Collection',
    highlights: ['Darling Superstar 82" Kanekalon', 'X-Pression & Lush Extensions', 'Boho Curls, Locs & Wigs'],
    advisorPrompt: 'Should I choose Darling Superstar 82", X-Pression, or Adorable Bouncy Curl for knotless braids?',
  },
  {
    slug: 'hair-care',
    route: '/hair-care',
    name: 'Hair Care & Relaxers',
    shortName: 'Hair Care',
    tagline: 'Strong roots, sleek edges, and healthy shine',
    description:
      'Everything for relaxed and natural crowns: Mega Growth Regular & Kids Crème Relaxers, ORS Olive Oil No-Lye, Curl La La Custard, Above Edge Wax, and Black Eagle & Cruset hair dyes.',
    accentHex: '#D97724',
    surfaceTint: '#FDF5ED',
    heroPhoto: '/assets/aistudio/1004345428_363f3f28.jpg',
    heroAlt: 'Mega Growth, ORS Olive Oil relaxers, and hair treatments on the shelves of Nonnies Collection',
    highlights: ['Mega Growth & ORS Relaxers', 'Edge Control & Curl Custards', 'Hair Dyes & Leave-In Treatments'],
    advisorPrompt: 'Compare Mega Growth Anti-Damage Relaxer and ORS Olive Oil No-Lye Relaxer for thick hair.',
  },
  {
    slug: 'makeup-nails',
    route: '/makeup-nails',
    name: 'Makeup & Nail Studio',
    shortName: 'Makeup & Nails',
    tagline: 'Bold matte lips, glossy nails, and effortless glam',
    description:
      'Stock up on Romantic May 24-Hour Matte Lipsticks, nourishing lip balms, soak-off Gel Polish, designer press-on nail art tips, cotton pads, and vanity essentials.',
    accentHex: '#E25245',
    surfaceTint: '#FEF2F0',
    heroPhoto: '/assets/aistudio/1004345426_5389c92f.jpg',
    heroAlt: 'Romantic May matte lipsticks, gel polish, and nail art tips at Nonnies Collection',
    highlights: ['Romantic May 24hr Matte Lips', 'Gel Polish & Nail Art Kits', 'Daily Glam & Beauty Tools'],
    advisorPrompt: 'Which Romantic May matte lipstick shades and nail kits pair best for an owambe or weekend outing?',
  },
  {
    slug: 'fragrances',
    route: '/fragrances',
    name: 'Perfumes & Body Mists',
    shortName: 'Perfumes',
    tagline: 'Unforgettable scents that last from morning to evening',
    description:
      'Oud classics and everyday favorites: 24K White, Riggs London Dynamo, Imperio Way, Smart 827, Burhan, Lovely, Clere & Velvet Love body mists, and pocket-friendly 3ml pure oil perfumes.',
    accentHex: '#9E2A5E',
    surfaceTint: '#FBF0F4',
    heroPhoto: '/assets/aistudio/1004345418_9c9fb544.jpg',
    heroAlt: 'Glass perfume cabinet featuring 24K White, Riggs London Dynamo, Imperio Way, and fine mists',
    highlights: ['24K White & Arabian Ouds', 'Riggs London & Imperio Way', 'Body Mists & 3ml Oil Perfumes'],
    advisorPrompt: 'Compare 24K White Oud, Riggs London Dynamo, and Imperio Way — which lasts longest in humid weather?',
  },
  {
    slug: 'daily-essentials',
    route: '/daily-essentials',
    name: 'Daily Care, Pads & Hygiene',
    shortName: 'Daily Care',
    tagline: 'Trusted household staples for fresh confidence every day',
    description:
      'All your everyday feminine and family care under one roof: Molped, Besense, Softcare, and My Girl sanitary pads, 48-hour roll-ons, Closeup, Pepsodent, Oral-B, Colgate, Kisskids wipes, and plush colorful bath towels.',
    accentHex: '#B8336A',
    surfaceTint: '#FCF1F6',
    heroPhoto: '/assets/aistudio/1004345443_d38976df.jpg',
    heroAlt: 'Molped, Besense, Softcare, and My Girl sanitary pads stocked at Nonnies Collection',
    highlights: ['Molped, Softcare & Besense Pads', '48hr Roll-Ons & Deodorants', 'Oral Care, Wipes & Bath Towels'],
    advisorPrompt: 'Compare Molped, Softcare, and Besense sanitary pads for heavy flow comfort and sensitive skin.',
  },
];

export const PRODUCTS: Product[] = [
  // SKINCARE & BODY CARE
  {
    id: 'sebamed-liquid-wash',
    name: 'Sebamed pH 5.5 Liquid Face & Body Wash',
    brand: 'Sebamed',
    department: 'skincare',
    subCategory: 'Dermatological Cleansers',
    image: '/assets/aistudio/1004345424_cbd45991.jpg',
    imageAlt: 'Sebamed pH 5.5 Liquid Face and Body Wash in the Nonnies Collection glass showcase',
    imagePosition: 'object-top',
    shortDesc: '100% soap-free pH 5.5 cleanser for sensitive, acne-prone, and delicate skin.',
    description:
      'Formulated in Germany to protect the skin’s natural acid mantle. Gently cleanses pores without stripping moisture, enriched with Pentavitin, vitamins, and Allantoin.',
    bestFor: ['Sensitive skin', 'Problematic & breakout-prone skin', 'Daily face & body cleansing'],
    keyBenefits: [
      'Soap-free and alkali-free pH 5.5 balance',
      'Prevents dryness and dehydration in warm weather',
      'Supports natural barrier protection',
    ],
    howToUse: 'Moisten skin, lather a small amount in palms, massage gently across face and body, then rinse thoroughly.',
    variants: ['200ml', '400ml', '1000ml Family Pump'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Glass Cabinet — Top Shelf',
  },
  {
    id: 'sebamed-nourishing-body-milk',
    name: 'Sebamed Nourishing Body Milk & Baby Care Range',
    brand: 'Sebamed',
    department: 'skincare',
    subCategory: 'Body Lotions & Baby Care',
    image: '/assets/aistudio/1004345418_9c9fb544.jpg',
    imageAlt: 'Sebamed Nourishing Body Milk and Baby Sebamed bottles on shelf',
    imagePosition: 'object-top',
    shortDesc: 'Deeply hydrating sweet almond oil & shea butter body milk for adults and babies.',
    description:
      'Available in both Adult Nourishing Body Milk and Baby Sebamed Body Milk + Skin Care Oil with Panthenol. Calms dryness, restores softness, and absorbs cleanly without greasiness.',
    bestFor: ['Dry to normal skin', 'Babies & delicate skin', 'Harmattan dryness'],
    keyBenefits: [
      'Enriched with Sweet Almond Oil, Shea Butter & Panthenol',
      'Dermatologically & clinically tested pH 5.5',
      'Non-greasy velvety finish for everyday glow',
    ],
    howToUse: 'Apply generously after bathing onto slightly damp skin morning and night.',
    variants: ['Adult Nourishing Body Milk', 'Baby Sebamed Body Milk', 'Baby Cream Extra Soft', 'Baby Skin Care Oil'],
    availability: 'In Stock',
    featured: true,
    shelfLocation: 'Glass Cabinet — Top Shelf',
  },
  {
    id: 'st-ives-body-wash',
    name: 'St. Ives Pink Lemon & Mandarin Orange Body Wash',
    brand: 'St. Ives',
    department: 'skincare',
    subCategory: 'Exfoliating Body Washes',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'St. Ives Pink Lemon and Mandarin Orange body washes on top shelf',
    imagePosition: 'object-top',
    shortDesc: 'Zesty citrus-infused wash that polishes away dullness for even-toned radiance.',
    description:
      'Made with 100% natural lemon peel and citrus extracts, St. Ives lifts away dead skin cells and revives tired skin with a bright, uplifting scent.',
    bestFor: ['Dull or uneven skin tone', 'Daily gentle exfoliation', 'Fresh citrus scent lovers'],
    keyBenefits: [
      '100% natural citrus & plant-based cleansers',
      'Paraben-free and dermatologist tested',
      'Leaves skin silky-smooth and refreshed',
    ],
    howToUse: 'Pour onto a bath net sponge, lather over wet skin in circular motions, and rinse clean.',
    variants: ['Pink Lemon & Mandarin Orange', 'Citrus & Vitamin C Glow'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Main Wall — Top Shelf',
  },
  {
    id: 'dove-nourishing-wash',
    name: 'Dove 0% Sulfate Deeply Nourishing Body Wash',
    brand: 'Dove',
    department: 'skincare',
    subCategory: 'Moisturizing Body Washes',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Dove 0% Nourishing Body Wash on the Nonnies Collection top shelf',
    imagePosition: 'object-top',
    shortDesc: 'Ultra-creamy 0% sulfate wash for softer, smoother skin after just one shower.',
    description:
      'Crafted with skin-natural moisturizers and plant-based cleansers, Dove 0% Sulfate pampers dry skin and locks in lasting hydration without harsh foam stripping.',
    bestFor: ['Dry skin', 'Everyday gentle bathing', 'Sensitive skin barriers'],
    keyBenefits: [
      '0% SLES sulfates for extra-gentle cleansing',
      'Rich whipped lather with classic clean Dove scent',
      'Softens elbows, knees, and dry patches',
    ],
    howToUse: 'Squeeze onto wet bath sponge or palms, massage into a rich cream lather, and rinse.',
    variants: ['Deeply Nourishing 500ml', 'Shea Butter & Warm Vanilla'],
    availability: 'In Stock',
    shelfLocation: 'Main Wall — Top Shelf',
  },
  {
    id: 'fruiser-goats-milk',
    name: 'Fruiser Goat’s Milk Double Moisturizing Shower Cream',
    brand: 'Fruiser',
    department: 'skincare',
    subCategory: 'Shower Creams',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Fruiser Goats Milk Shower Cream pump bottles',
    imagePosition: 'object-top',
    shortDesc: 'Generous family-size pump shower cream enriched with nourishing goat’s milk.',
    description:
      'A Nigerian household favorite! Fruiser Goat’s Milk Shower Cream delivers rich creamy lather, gentle brightening, and lasting smoothness in an economical pump bottle.',
    bestFor: ['Whole-family bathing', 'Normal to dry skin', 'Value-conscious glow seekers'],
    keyBenefits: [
      'Rich in natural lactic acid & milk proteins',
      'Convenient pump dispenser for shower ease',
      'Leaves skin supple with a soft milky fragrance',
    ],
    howToUse: 'Dispense 1–2 pumps onto a wet sponge, work into a creamy lather, and rinse well.',
    variants: ['Goat’s Milk Pearl Powder', 'Goat’s Milk Firming'],
    availability: 'Popular Pick',
    shelfLocation: 'Main Wall — Top Shelf',
  },
  {
    id: 'white-care-body-shampoo',
    name: 'White Care Brightening Body Shampoo (Carrot & Blueberry)',
    brand: 'White Care',
    department: 'skincare',
    subCategory: 'Brightening Body Washes',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'White Care Carrot and Blueberry brightening body shampoos',
    imagePosition: 'object-top',
    shortDesc: '2X moisturizing brightening body washes with antioxidant carrot or blueberry extracts.',
    description:
      'Designed to revive melanin-rich skin with vitamin-packed fruit extracts. Helps fade dullness while delivering 2X moisture in generous 1000ml pump bottles.',
    bestFor: ['Brightening dull skin', 'Uneven tone', 'Daily moisturizing wash'],
    keyBenefits: [
      'Available in Carrot Glow & Blueberry Antioxidant formulas',
      '2X moisturizing complex keeps skin soft all day',
      'Large family pump bottle',
    ],
    howToUse: 'Use daily with a bath sponge; leave lather on skin for 1–2 minutes before rinsing for best glow.',
    variants: ['Carrot Brightening 1000ml', 'Blueberry Moisturizing 1000ml'],
    availability: 'In Stock',
    shelfLocation: 'Main Wall — Top Shelf',
  },
  {
    id: 'cosmo-exfoliating-wash',
    name: 'Cosmo Lightening & Exfoliating Body Wash',
    brand: 'Cosmo',
    department: 'skincare',
    subCategory: 'Exfoliating Body Washes',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Cosmo Exfoliating Lightening Body Wash bottle',
    imagePosition: 'object-top',
    shortDesc: 'Micro-exfoliating wash that buffs rough texture and boosts smooth radiance.',
    description:
      'Infused with fine exfoliating beads and skin-brightening botanicals to gently polish rough areas and prep skin for better lotion absorption.',
    bestFor: ['Rough texture & ingrown bumps', 'Prepping skin for body oils', 'Weekly or daily polish'],
    keyBenefits: [
      'Fine non-abrasive exfoliating particles',
      'Promotes smoother, more radiant skin tone',
      'Refreshing berry-floral shower fragrance',
    ],
    howToUse: 'Massage gently onto wet skin 3–4 times weekly, focusing on elbows, knees, and shoulders.',
    variants: ['Exfoliating Glow 750ml'],
    availability: 'New Shelf Arrival',
    shelfLocation: 'Main Wall — Top Shelf',
  },
  {
    id: 'raw-african-black-soap',
    name: 'Authentic Raw African Black Soap Chunks',
    brand: 'Nonnies Natural Care',
    department: 'skincare',
    subCategory: 'Traditional Natural Soaps',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Jar of authentic raw African black soap chunks on the middle shelf',
    imagePosition: 'object-center',
    shortDesc: 'Pure, traditional unrefined black soap chunks for clarifying face and body care.',
    description:
      'Sourced fresh and packed in generous chunks right on our shelf. Loved across Nigeria for clarifying blemishes, soothing razor bumps, and leaving skin deeply clean and naturally glowing.',
    bestFor: ['Oily & blemish-prone skin', 'Natural skincare minimalists', 'Custom DIY glow mixes'],
    keyBenefits: [
      'Deeply clarifies excess oil and impurities',
      'Zero synthetic dyes or harsh fragrances',
      'Can be used pure or whipped with honey & shea butter',
    ],
    howToUse: 'Pinch a small piece, lather between wet hands or on a sponge, apply lightly, and follow with moisturizer.',
    variants: ['Single Chunk', 'Medium Pack', 'Family Jar'],
    availability: 'Popular Pick',
    shelfLocation: 'Main Wall — Shelf 3',
  },

  // WIGS, BRAIDS & ATTACHMENTS
  {
    id: 'darling-superstar-82',
    name: 'Darling Superstar 82" 100% Kanekalon Braiding Hair',
    brand: 'Darling',
    department: 'hair-attachments',
    subCategory: 'Braiding Attachments',
    image: '/assets/aistudio/1004345422_ba162e6c.jpg',
    imageAlt: 'Darling Superstar 82 inch Kanekalon braiding hair packs on the wall',
    imagePosition: 'object-center',
    shortDesc: 'Ultra-long 82" hot-water-set Kanekalon fiber for sleek knotless, box braids & twists.',
    description:
      'Nigeria’s iconic braiding attachment! Darling Superstar 82" is tangle-free, featherlight, itch-free, and seals effortlessly in hot water for crisp ends or bouncy curls.',
    bestFor: ['Knotless braids', 'Waist-length box braids', 'Senegalese & passion twists'],
    keyBenefits: [
      '100% Japanese Kanekalon flame-retardant fiber',
      'Extra-long 82-inch full volume per pack',
      'Hot-water sets smoothly without frizzing',
    ],
    howToUse: 'Use 3–4 packs for medium waist-length knotless braids; dip ends in hot water to seal cleanly.',
    variants: ['Color 1 (Jet Black)', 'Color 2 (Dark Brown)', 'Color 30 (Light Auburn)', 'Color 33 (Rich Copper)', 'Color 350 / Ginger', 'Burgundy Wine'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Attachments Wall — Center Display',
  },
  {
    id: 'lush-hair-extensions',
    name: 'Lush Hair Braiding & Twist Extensions',
    brand: 'Lush Hair',
    department: 'hair-attachments',
    subCategory: 'Braiding & Twist Hair',
    image: '/assets/aistudio/1004345422_ba162e6c.jpg',
    imageAlt: 'Lush Hair braiding packs hanging on the upper wall',
    imagePosition: 'object-top',
    shortDesc: 'Soft, lightweight, pre-stretched Lush extensions in trending Nigerian color blends.',
    description:
      'Loved by stylists across Enugu State and nationwide for its silky texture and zero-tangle parting. Perfect for fast salon braiding and protective styling.',
    bestFor: ['Pre-stretched fast braiding', 'Cornrows & stitch braids', 'Sensitive scalps'],
    keyBenefits: [
      'Feather-soft texture that feels gentle on fingers and neck',
      'Minimal shedding during braiding',
      'Holds neat braids for 4–6 weeks',
    ],
    howToUse: 'Section and braid directly from the pack; mousse and tie down with a silk scarf for a glossy finish.',
    variants: ['Color 1', 'Color 1B', 'Color 4/30 Blend', 'Ombre Honey'],
    availability: 'In Stock',
    shelfLocation: 'Attachments Wall — Top Row',
  },
  {
    id: 'xpression-collection',
    name: 'X-Pression Collection Original Braiding Hair',
    brand: 'X-Pression',
    department: 'hair-attachments',
    subCategory: 'Classic Braiding Attachments',
    image: '/assets/aistudio/1004345443_d38976df.jpg',
    imageAlt: 'X-Pression Collection packs displayed along the top rack',
    imagePosition: 'object-top',
    shortDesc: 'Classic salon-favorite voluminous braiding hair with natural luster.',
    description:
      'The timeless Nigerian staple for chunky braids, Ghanaian weaving, and crochet styling. Full-bodied, brushable, and built to stay neat week after week.',
    bestFor: ['Ghanaian weaving (Shuku / All-back)', 'Jumbo box braids', 'Long-lasting protective styles'],
    keyBenefits: [
      'Rich natural shine without artificial plastic sheen',
      'Generous fiber weight per pack',
      'Easy hot-water curling and sealing',
    ],
    howToUse: 'Pre-stretch gently before braiding for tapered natural-looking tips.',
    variants: ['Color 1', 'Color 1B', 'Color 2', 'Color 27/30'],
    availability: 'Popular Pick',
    shelfLocation: 'Crochet & Attachments Rack — Top',
  },
  {
    id: 'adorable-bouncy-curl',
    name: 'Adorable Bouncy Curl & Boho Wave Packs',
    brand: 'Adorable',
    department: 'hair-attachments',
    subCategory: 'Curls, Waves & Wigs',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Adorable Bouncy Curl packs hanging above the main skincare shelf',
    imagePosition: 'object-top',
    shortDesc: 'Springy, defined curls for goddess braids, boho knotless, and quick weave-ons.',
    description:
      'Add instant movement and feminine bounce to boho braids or sew-in weaves. Crafted to keep lively ringlet definition with minimal tangling.',
    bestFor: ['Boho knotless braids', 'Crochet bouncy curls', 'Glamorous sew-in weaves'],
    keyBenefits: [
      'Soft touchable ringlets with natural movement',
      'Lightweight all-day comfort in Nigerian heat',
      'Blends seamlessly with braiding hair',
    ],
    howToUse: 'Feed curls in during boho braiding or crochet directly onto cornrow base; refresh with light leave-in mist.',
    variants: ['Natural Black 1B', 'Chocolate Brown #4', 'Honey Highlight'],
    availability: 'New Shelf Arrival',
    featured: true,
    shelfLocation: 'Main Wall — Upper Hanging Rack',
  },
  {
    id: 'crochet-faux-locs-helena',
    name: 'Crochet Faux Locs, Box Braids & Helena Curls',
    brand: 'Nonnies Crown Studio',
    department: 'hair-attachments',
    subCategory: 'Crochet Hair & Locs',
    image: '/assets/aistudio/1004345443_d38976df.jpg',
    imageAlt: 'Pre-looped crochet faux locs, box braids, and Helena curls hanging on rack',
    imagePosition: 'object-bottom',
    shortDesc: 'Ready-to-install pre-looped faux locs, butterfly locs, and crochet curls in half the salon time.',
    description:
      'Get a flawless salon crown in under two hours! Pre-looped crochet locs and braided packs give full texture, natural parting, and reusable durability.',
    bestFor: ['Quick protective styles', 'Busy professionals & students', 'Low-tension hair care'],
    keyBenefits: [
      'Pre-looped for effortless crochet installation',
      'Soft distressed & goddess loc textures',
      'Lightweight enough for high buns and ponytails',
    ],
    howToUse: 'Cornrow natural hair neatly and attach pre-looped strands with a crochet latch hook.',
    variants: ['24" Soft Faux Locs (1B)', '24" Burgundy Locs', 'Helena Curly Crochet', 'Pre-Braided Box Braids'],
    availability: 'In Stock',
    shelfLocation: 'Crochet Rack — Lower Display',
  },
  {
    id: 'rosemary-natural-extensions',
    name: 'Rosemary Soft Natural & Blonde Tone Extensions',
    brand: 'Rosemary',
    department: 'hair-attachments',
    subCategory: 'Specialty Color Extensions',
    image: '/assets/aistudio/1004345422_ba162e6c.jpg',
    imageAlt: 'Rosemary platinum blonde natural synthetic hair extension pack',
    imagePosition: 'object-top',
    shortDesc: 'Statement blonde, honey, and natural synthetic extensions for bold protective looks.',
    description:
      'Stand out with bright platinum, butter-blonde, and soft natural textures that install smoothly for festival braids, twists, or custom wig making.',
    bestFor: ['Bold statement braids', 'Custom color highlights', 'Wig styling'],
    keyBenefits: [
      'Vibrant true-to-tone blonde & natural hues',
      'Soft kink-free synthetic strands',
      'Easy to blend for ombre or peekaboo highlights',
    ],
    howToUse: 'Blend with darker bases for dimensional highlights or install full-head for a show-stopping glow.',
    variants: ['613 Blonde', 'Natural Off-White / Platinum', 'Soft Brown'],
    availability: 'In Stock',
    shelfLocation: 'Attachments Wall — Top Right',
  },

  // HAIR CARE & RELAXERS
  {
    id: 'mega-growth-relaxer',
    name: 'Mega Growth Anti-Damage Crème Relaxer (Regular +2 Free)',
    brand: 'Profectiv Mega Growth',
    department: 'hair-care',
    subCategory: 'Hair Relaxers',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Mega Growth Anti-Damage Creme Relaxer boxes on shelf 2',
    imagePosition: 'object-center',
    shortDesc: 'Strengthening crème-on-crème relaxer infused with natural oils and conditioning proteins.',
    description:
      'Trusted across Nigerian salons for silky-straight results without sacrificing thickness. Comes with bonus neutralizing & deep conditioning steps to defend against breakage.',
    bestFor: ['Fine to medium/coarse hair', 'Reducing relaxer breakage', 'Silky salon touch-ups'],
    keyBenefits: [
      'Infused with Olive, Shea, Avocado, Coconut & Argan oils',
      'Anti-damage formula strengthens hair from root to tip',
      'Value pack with +2 Free conditioning extras',
    ],
    howToUse: 'Base scalp thoroughly, apply to new growth only, smooth gently, rinse, and neutralize completely.',
    variants: ['Regular Strength (+2 Free)', 'Super Strength', 'Mega Growth Daily Leave-In Sachets'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Main Wall — Shelf 2',
  },
  {
    id: 'ors-olive-oil-relaxer',
    name: 'ORS Olive Oil Ultra Nourishing No-Lye Relaxer',
    brand: 'ORS',
    department: 'hair-care',
    subCategory: 'No-Lye Hair Relaxers',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'ORS Olive Oil Ultra Nourishing No-Lye Hair Relaxer box',
    imagePosition: 'object-center',
    shortDesc: 'Moisture-rich olive oil no-lye relaxer kit for soft, luminous, bouncy hair.',
    description:
      'Enriched with historic Olive Oil fatty acids that infuse moisture directly into strands while straightening. Includes built-in scalp protection and replenishing conditioner.',
    bestFor: ['Dry or sensitive scalps', 'Coarse & thick hair textures', 'Lustrous moisture retention'],
    keyBenefits: [
      'No-lye crème-on-crème mixing for gentler scalp comfort',
      'Restores natural shine and elasticity',
      'Complete multi-step salon kit in one box',
    ],
    howToUse: 'Mix activator and base smoothly per leaflet instructions, apply to new growth, and finish with Replenishing Pak.',
    variants: ['Normal Strength', 'Extra Strength', 'Touch-Up Kit'],
    availability: 'Popular Pick',
    shelfLocation: 'Main Wall — Shelf 2',
  },
  {
    id: 'mega-growth-kids-relaxer',
    name: 'Mega Growth Kids 6-Value Pack Conditioning Relaxer',
    brand: 'Profectiv Mega Growth',
    department: 'hair-care',
    subCategory: 'Kids Hair Care',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Mega Growth Kids Relaxer pink value box on shelf 2',
    imagePosition: 'object-center',
    shortDesc: 'Extra-gentle nourishing no-lye kit formulated specifically for children’s delicate hair.',
    description:
      'Makes detangling and styling stress-free while protecting young scalps with rich natural oils and conditioning softeners.',
    bestFor: ['Children’s tender scalps', 'Easy tangle-free combing', 'Gentle softening'],
    keyBenefits: [
      'Ultra-mild conditioning formula for kids',
      '6-piece value care system inside',
      'Leaves hair soft, manageable, and shiny',
    ],
    howToUse: 'Follow child-safe timing instructions closely, avoid scalp contact, and neutralize thoroughly.',
    variants: ['Kids Value Kit (6 Pack)'],
    availability: 'In Stock',
    shelfLocation: 'Main Wall — Shelf 2 Right',
  },
  {
    id: 'curl-la-la-custard',
    name: 'Aunt Jackie’s Curl La La Defining Curl Custard & Leave-In Milk',
    brand: 'Aunt Jackie’s',
    department: 'hair-care',
    subCategory: 'Natural Hair Styling',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Curl La La Defining Curl Custard jar and Leave-In Conditioning Milk bottle',
    imagePosition: 'object-center',
    shortDesc: 'Shea butter & olive oil custard for juicy, frizz-free twist-outs, coils, and braids.',
    description:
      'Say goodbye to crunchy flakes! Curl La La defines natural coils, bantu knots, and wash-and-go styles with touchable bounce and long-lasting hydration.',
    bestFor: ['4C / 4B / 4A natural hair', 'Twist-outs & braid-outs', 'Moisture-rich curl definition'],
    keyBenefits: [
      'Enriched with Shea Butter & Olive Oil',
      'Zero sticky build-up or white flaking',
      'Pairs smoothly with Leave-In Conditioning Milk',
    ],
    howToUse: 'Apply to damp, detangled hair in small sections and twist or shingle curls to define.',
    variants: ['Curl La La Custard Jar', 'Leave-In Conditioning Milk'],
    availability: 'In Stock',
    shelfLocation: 'Main Wall — Shelf 2 & 4',
  },
  {
    id: 'above-edge-wax-dyes',
    name: 'Above Edge Wax, Black Eagle & Cruset Hair Dyes',
    brand: 'Above / Black Eagle / Cruset',
    department: 'hair-care',
    subCategory: 'Edge Control & Hair Color',
    image: '/assets/aistudio/1004345428_363f3f28.jpg',
    imageAlt: 'Above Edge Wax, Black Eagle Hair Dye, and Cruset Hair Dye on shelf 3',
    imagePosition: 'object-center',
    shortDesc: '24-hour sleek edge hold and rich jet-black or glossy color refreshers for hair and wigs.',
    description:
      'Keep baby hairs laid in Nigerian humidity with Above Edge Wax, and revive faded wigs or natural hair with rich, glossy Black Eagle, Cruset, and Black-N-Nature dyes.',
    bestFor: ['Laid sleek edges', 'Reviving jet-black wigs & braids', 'Covering grey strands'],
    keyBenefits: [
      'Humidity-resistant firm hold without white residue',
      'Deep, luminous jet-black hair dye pigment',
      'Quick at-home or salon application',
    ],
    howToUse: 'Slick edges with a spoolie brush and tie with a satin wrap for 5 minutes; apply dye with gloves as directed.',
    variants: ['Above Edge Wax', 'Black Eagle Deep Black Dye', 'Cruset Hair Dye', 'Black-N-Nature Dye'],
    availability: 'In Stock',
    shelfLocation: 'Main Wall — Shelf 3',
  },
  {
    id: 'treatment-sachets-pack',
    name: 'Mega Growth & Lush Daily Leave-In & Shampoo Sachets',
    brand: 'Mega Growth / Lush',
    department: 'hair-care',
    subCategory: 'Wash-Day Treatments',
    image: '/assets/aistudio/1004345443_d38976df.jpg',
    imageAlt: 'Hanging strips of Mega Growth and Lush mentholated shampoo and leave-in sachets',
    imagePosition: 'object-top',
    shortDesc: 'Single-use wash-day power sachets for refreshing scalps, braids, and natural hair.',
    description:
      'Perfect for travel, salon visits, or trying a new treatment! Stock up on Mega Growth Daily Leave-In Strengthener, Stimulating Shampoo, and Lush Mentholated Cooling Shampoo.',
    bestFor: ['Quick salon wash days', 'Travel & boarding school kits', 'Itchy scalp relief'],
    keyBenefits: [
      'Mentholated cooling relief for braided scalps',
      'Protein-rich strengthener cuts shedding',
      'Pocket-friendly single or strip packs',
    ],
    howToUse: 'Massage shampoo sachet onto wet scalp, rinse well, and follow with Leave-In Strengthener.',
    variants: ['Mega Growth Leave-In Sachet', 'Mega Growth Stimulating Shampoo', 'Lush Mentholated Shampoo', 'Lush Leave-In Treatment'],
    availability: 'In Stock',
    shelfLocation: 'Crochet Rack — Left Strip',
  },

  // MAKEUP & NAIL STUDIO
  {
    id: 'romantic-may-matte-lipstick',
    name: 'Romantic May 24-Hour Matte Lipstick Collection',
    brand: 'Romantic May',
    department: 'makeup-nails',
    subCategory: 'Lipsticks & Lip Care',
    image: '/assets/aistudio/1004345426_5389c92f.jpg',
    imageAlt: 'Romantic May 24-Hour Matte Lipstick display boxes on the beauty counter',
    imagePosition: 'object-center',
    shortDesc: 'Velvety, high-pigment 24-hour matte shades made to flatter deep and warm skin tones.',
    description:
      'From everyday caramel nudes to rich hibiscus berry and classic owambe red, Romantic May glides on smoothly and stays transfer-resistant through meals and celebrations.',
    bestFor: ['All-day matte lip color', 'Weddings, owambes & date nights', 'Rich melanin-flattering pigments'],
    keyBenefits: [
      'One-swipe intense velvet payoff',
      'Long-wearing 24-hour smudge-resistant finish',
      'Comfortable non-cracking matte wear',
    ],
    howToUse: 'Exfoliate lips, line with a brown or matching lip pencil, and swipe Romantic May evenly across lips.',
    variants: ['Ruby Red', 'Berry Rose', 'Cocoa Nude', 'Soft Mauve', 'Full Assorted Box'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Beauty Counter — Center',
  },
  {
    id: 'gel-polish-nail-art-kit',
    name: 'Soak-Off Gel Polish & Designer Nail Art Tips',
    brand: 'Nonnies Nail Bar',
    department: 'makeup-nails',
    subCategory: 'Nails & Manicure',
    image: '/assets/aistudio/1004345426_5389c92f.jpg',
    imageAlt: 'Gel Polish set and basket of designer press-on nail art tips on counter',
    imagePosition: 'object-left',
    shortDesc: 'High-gloss gel polishes, press-on nail art designs, cotton balls, and precision clippers.',
    description:
      'Create salon-worthy manicures at home or stock your nail table! Includes glossy soak-off gel polishes, patterned nail tips, nail glue, cotton balls, and manicure tools.',
    bestFor: ['Instant glam press-on manicures', 'Home & mobile nail technicians', 'Weekend glow-ups'],
    keyBenefits: [
      'Mirror-shine chip-resistant color',
      'Trendy coffin, almond & square nail art packs',
      'Complete accessories from clippers to cotton balls',
    ],
    howToUse: 'Buff natural nails lightly, wipe clean, apply chosen nail tips with OK Bond / nail glue, or cure Gel Polish under UV/LED lamp.',
    variants: ['Gel Polish 12-Color Set', 'Designer Press-On Nail Art Pack', 'Manicure Clippers & Cotton Pack'],
    availability: 'New Shelf Arrival',
    shelfLocation: 'Beauty Counter — Left Basket',
  },

  // PERFUMES & BODY MISTS
  {
    id: '24k-white-oud',
    name: '24K White Eau de Parfum',
    brand: '24K Fragrances',
    department: 'fragrances',
    subCategory: 'Signature Eau de Parfum',
    image: '/assets/aistudio/1004345424_cbd45991.jpg',
    imageAlt: '24K White perfume box inside the wooden glass showcase',
    imagePosition: 'object-center',
    shortDesc: 'Crisp, elegant white floral and warm musk fragrance with magnetic staying power.',
    description:
      'A crowd-favorite statement perfume in our New Haven glass cabinet! Opens with fresh bergamot and white florals before settling into a clean, luxurious amber-musk trail that turns heads.',
    bestFor: ['Everyday luxury signature scent', 'Church, office & special events', 'Gift boxes'],
    keyBenefits: [
      'Long-lasting Eau de Parfum concentration',
      'Clean, luminous scent suited to warm weather',
      'Presented in a gift-ready keepsake box',
    ],
    howToUse: 'Mist onto pulse points (wrists, neck, behind ears) right after applying unscented lotion.',
    variants: ['100ml Eau de Parfum'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Glass Cabinet — Shelf 2 Left',
  },
  {
    id: 'riggs-london-dynamo',
    name: 'Riggs London Dynamo & Body Spray Collection',
    brand: 'Riggs London',
    department: 'fragrances',
    subCategory: 'Perfumes & Deodorant Sprays',
    image: '/assets/aistudio/1004345424_cbd45991.jpg',
    imageAlt: 'Riggs London Dynamo amber box in the Nonnies Collection perfume display',
    imagePosition: 'object-center',
    shortDesc: 'Bold, charismatic British-inspired scent built for all-day freshness and confidence.',
    description:
      'Known across Nigeria for projecting effortlessly even on hot afternoons. Available as both the boxed Riggs London Dynamo perfume and matching Riggs perfumed body sprays.',
    bestFor: ['Long workdays & outings', 'Unisex & gifting for him or her', 'High-projection freshness'],
    keyBenefits: [
      'Strong sillage that lingers on fabrics all day',
      'Fresh aromatic-woody and amber character',
      'Pairs with Riggs matching body spray for double longevity',
    ],
    howToUse: 'Spray body mist after showering and layer Riggs Dynamo perfume over pulse points.',
    variants: ['Dynamo Eau de Parfum', 'Riggs Perfumed Body Spray'],
    availability: 'Popular Pick',
    shelfLocation: 'Glass Cabinet — Shelf 2 Right',
  },
  {
    id: 'imperio-way-smart-827',
    name: 'Imperio Way, Smart 827 & Lovely Fine Perfumes',
    brand: 'Imperio / Smart / Lovely',
    department: 'fragrances',
    subCategory: 'Feminine Floral & Sweet Scents',
    image: '/assets/aistudio/1004345424_cbd45991.jpg',
    imageAlt: 'Imperio Way, Smart 827, Burhan, and Lovely perfumes in glass cabinet',
    imagePosition: 'object-center',
    shortDesc: 'Playful, feminine floral-vanilla and designer-inspired perfumes for every mood.',
    description:
      'Curated for women who love soft petals, sweet vanilla, and uplifting daytime scents. Choose Imperio Way for modern floral elegance, Smart 827 for classic charm, or Lovely for romantic sweetness.',
    bestFor: ['Sweet floral scent lovers', 'Handbag fragrance refreshes', 'Affordable luxury gifting'],
    keyBenefits: [
      'Wide selection of feminine floral, fruity & oriental notes',
      'Beautifully boxed for birthdays and bridal showers',
      'Gentle, compliment-pulling trail',
    ],
    howToUse: 'Spritz lightly on wrists, collarbones, and clothes before stepping out.',
    variants: ['Imperio Way', 'Smart Collection 827', 'Lovely EDP', 'Burhan Classic'],
    availability: 'In Stock',
    shelfLocation: 'Glass Cabinet — Shelf 2 Center',
  },
  {
    id: 'body-mists-oil-perfumes',
    name: 'Clere, Velvet Love Body Mists & 3ml Pure Oil Perfumes',
    brand: 'Clere / Mix Pack Oils',
    department: 'fragrances',
    subCategory: 'Body Mists & Oil Perfumes',
    image: '/assets/aistudio/1004345426_5389c92f.jpg',
    imageAlt: 'Colorful row of body mists, perfumed sprays, and 3ml pure oil perfumes',
    imagePosition: 'object-right',
    shortDesc: 'Fruity, floral splash mists and concentrated alcohol-free 3ml roll-on oil perfumes.',
    description:
      'Layer like a Nigerian fragrance pro! Start with an alcohol-free 3ml pure oil perfume on your pulse points, then finish with a vibrant cloud of Clere, Emergency, or Velvet Love body mist.',
    bestFor: ['Scent layering routines', 'Purse & campus essentials', 'Alcohol-free skin-safe perfume'],
    keyBenefits: [
      'Pure oil perfumes cling to skin for 12+ hours',
      'Refreshing colorful mists for instant midday lift',
      'Budget-friendly variety to collect multiple scents',
    ],
    howToUse: 'Roll 3ml oil perfume onto neck and inner elbows, then mist Clere or Velvet Love over clothing.',
    variants: ['Velvet Love Mist', 'Clere Perfumed Spray', 'Emergency Body Mist', 'Mix Pack 3ml Pure Oil Perfume'],
    availability: 'Popular Pick',
    shelfLocation: 'Beauty Counter & Fragrance Showcase',
  },

  // DAILY CARE, PADS & HYGIENE
  {
    id: 'molped-softcare-pads',
    name: 'Molped & Softcare Ultra-Soft Sanitary Pads',
    brand: 'Molped / Softcare',
    department: 'daily-essentials',
    subCategory: 'Feminine Care',
    image: '/assets/aistudio/1004345443_d38976df.jpg',
    imageAlt: 'Molped purple packs and Softcare sanitary pads stocked on the main rack',
    imagePosition: 'object-top',
    shortDesc: 'Breathable, cotton-soft wings with rapid leak-lock channels for worry-free comfort.',
    description:
      'Two of Nigeria’s most trusted feminine hygiene brands always freshly stocked. Molped’s skin-friendly nylon-free top layer and Softcare’s super-absorbent gel core keep you dry and confident day and night.',
    bestFor: ['Sensitive skin comfort', 'Heavy flow & overnight protection', 'Zero-chafe daily movement'],
    keyBenefits: [
      'Breathable soft cotton-feel surface prevents heat irritation',
      'Secure wings stay comfortably in place',
      'Individually wrapped for clean handbag carry',
    ],
    howToUse: 'Change every 4–6 hours for peak freshness; pair overnight heavy-flow packs with daily pantyliners.',
    variants: ['Molped Maxi / Ultra Soft', 'Softcare Ultra-Thin', 'Softcare Overnight'],
    availability: 'Popular Pick',
    featured: true,
    shelfLocation: 'Daily Care Rack — Top Center',
  },
  {
    id: 'besense-mygirl-pads',
    name: 'Besense & My Girl Everyday Sanitary Pads',
    brand: 'Besense / My Girl',
    department: 'daily-essentials',
    subCategory: 'Feminine Care',
    image: '/assets/aistudio/1004345443_d38976df.jpg',
    imageAlt: 'Besense blue packs and My Girl yellow packs hanging neatly on rack',
    imagePosition: 'object-top',
    shortDesc: 'Reliable, super-absorbent, value-friendly pads ideal for everyday & campus stocking.',
    description:
      'Designed for dependable dryness without stretching your monthly budget. Soft contoured cushioning and quick-dry layers keep you fresh from morning lectures to evening errands.',
    bestFor: ['Everyday cycle comfort', 'Value monthly stocking', 'Teens & university students'],
    keyBenefits: [
      '3D super-absorbent core locks moisture away quickly',
      'Soft edges for comfortable walking and sitting',
      'Available in convenient individual and multi-packs',
    ],
    howToUse: 'Keep a spare pack in your handbag or school tote for effortless preparedness.',
    variants: ['Besense Sanitary Pads', 'My Girl 3D Super Absorbent'],
    availability: 'In Stock',
    shelfLocation: 'Daily Care Rack — Top',
  },
  {
    id: 'nivea-sure-rollons',
    name: '48hr Anti-Perspirant Roll-Ons (Nivea, Sure, Riggs & Dermacare)',
    brand: 'Nivea / Sure / Riggs',
    department: 'daily-essentials',
    subCategory: 'Roll-Ons & Deodorants',
    image: '/assets/aistudio/1004345426_5389c92f.jpg',
    imageAlt: 'Glass cabinet filled with Nivea, Sure, Riggs, and Dermacare roll-on deodorants',
    imagePosition: 'object-bottom',
    shortDesc: 'No-stain 48hr & 72hr underarm protection built for Nigeria’s sunny, active days.',
    description:
      'Choose from Nivea Black & White Invisible (no white marks on black dresses, no yellow stains on white shirts), Sure 48h MotionSense, Riggs, and gentle Dermacare roll-ons.',
    bestFor: ['Tropical heat & humidity', 'Protecting dark & white outfits', 'Even-toned smooth underarms'],
    keyBenefits: [
      'Long-lasting 48hr–72hr odor and sweat defense',
      'Quick-drying non-sticky roll-on glides',
      'Gentle alcohol-free variants available',
    ],
    howToUse: 'Apply to clean, dry underarms after bathing and allow 30 seconds to dry before dressing.',
    variants: ['Nivea Black & White 72hr', 'Sure 48hr Brightening', 'Riggs Roll-On', 'Dermacare Gentle'],
    availability: 'Popular Pick',
    shelfLocation: 'Glass Counter — Lower Left',
  },
  {
    id: 'daily-oral-care-wipes',
    name: 'Family Oral Care & Kisskids Baby Wipes',
    brand: 'Closeup / Pepsodent / Oral-B / Colgate / Kisskids',
    department: 'daily-essentials',
    subCategory: 'Oral Care & Wipes',
    image: '/assets/aistudio/1004345426_5389c92f.jpg',
    imageAlt: 'Rows of Closeup, Pepsodent, Oral-B, Colgate toothpastes and Kisskids wipes',
    imagePosition: 'object-bottom',
    shortDesc: 'Complete family toothpaste lineup plus ultra-gentle Kisskids moist wipes.',
    description:
      'Pick up all your household freshness essentials alongside your beauty haul: Closeup Deep Action, Pepsodent Cavity Fighter, Oral-B Pro-Health, Colgate Herbal, and soft Kisskids wipes.',
    bestFor: ['Whole-family restocks', 'Fresh breath & whitening', 'Makeup removal & baby care wipes'],
    keyBenefits: [
      '100% genuine sealed packs from trusted global brands',
      'Herbal, charcoal, whitening & mint gel options',
      'Soft alcohol-free Kisskids wipes for purse or nursery',
    ],
    howToUse: 'Brush twice daily for 2 minutes; reseal Kisskids wipe pack tightly after each use.',
    variants: ['Closeup Menthol', 'Pepsodent Triple Protection', 'Oral-B Toothpaste', 'Colgate Herbal', 'Kisskids Wipes'],
    availability: 'In Stock',
    shelfLocation: 'Beauty Counter — Lower Shelves',
  },
  {
    id: 'plush-bath-towels-sponges',
    name: 'Colorful Plush Bath Towels, Face Towels & Exfoliating Net Sponges',
    brand: 'Nonnies Home & Bath',
    department: 'daily-essentials',
    subCategory: 'Bath & Body Accessories',
    image: '/assets/aistudio/1004345594_17ad954e.jpg',
    imageAlt: 'Vibrant colorful plush bath towels hanging at the entrance of Nonnies Collection',
    imagePosition: 'object-left',
    shortDesc: 'Soft absorbent cotton towels and authentic African exfoliating net sponges in joyful shades.',
    description:
      'Brighten your bathroom routine with plush cotton bath and face towels in coral, turquoise, pink, and sunshine yellow, paired with long-lasting Nigerian exfoliating net sponges.',
    bestFor: ['Spa-like daily showers', 'Bridal, hostel & home upgrades', 'Gentle full-body exfoliation'],
    keyBenefits: [
      'Thick, quick-drying soft cotton weave',
      'Vibrant fade-resistant colors',
      'Long mesh bath nets reach back easily and dry hygienically',
    ],
    howToUse: 'Wash towels warm before first use; rinse exfoliating sponge well and hang dry after every shower.',
    variants: ['Plush Face Towel', 'Full Body Bath Towel', 'Colorful Exfoliating Net Sponge'],
    availability: 'In Stock',
    shelfLocation: 'Storefront Entrance & Bath Rack',
  },
];

export const NIGERIA_ZONES: NigeriaZone[] = [
  {
    id: 'south-east',
    name: 'South-East (Flagship Home)',
    flagship: true,
    states: ['Enugu', 'Anambra', 'Imo', 'Abia', 'Ebonyi'],
    keyCities: [
      { name: 'Independence Layout, Enugu', searchQuery: 'Independence Layout, Enugu, Nigeria' },
      { name: 'Nsukka, Enugu State', searchQuery: 'Nsukka, Enugu State, Nigeria' },
      { name: 'Awka, Anambra State', searchQuery: 'Awka, Anambra State, Nigeria' },
      { name: 'Onitsha, Anambra State', searchQuery: 'Onitsha, Anambra State, Nigeria' },
      { name: 'Owerri, Imo State', searchQuery: 'Owerri, Imo State, Nigeria' },
    ],
    deliveryPhase: 'Phase 1 — Same-Day & Next-Day Launch First (New Haven, GRA Enugu, Independence Layout, Nsukka, Awka)',
    beautyFocus: 'Owambe glam lipsticks, X-Pression & Darling extensions, Sebamed sensitive care & signature perfumes',
  },
  {
    id: 'south-south',
    name: 'South-South',
    states: ['Rivers', 'Delta', 'Edo', 'Akwa Ibom', 'Cross River', 'Bayelsa'],
    keyCities: [
      { name: 'Port Harcourt, Rivers', searchQuery: 'Port Harcourt, Rivers State, Nigeria' },
      { name: 'Asaba, Delta State', searchQuery: 'Asaba, Delta State, Nigeria' },
      { name: 'Warri, Delta State', searchQuery: 'Warri, Delta State, Nigeria' },
      { name: 'Benin City, Edo State', searchQuery: 'Benin City, Edo State, Nigeria' },
    ],
    deliveryPhase: 'Phase 1 — 1–2 Day Regional Waybill & Doorstep Rollout',
    beautyFocus: 'Humidity-proof edge control, Sebamed sensitive care, Darling braids & long-lasting Ouds',
  },
  {
    id: 'south-west',
    name: 'South-West',
    states: ['Lagos', 'Ogun', 'Oyo', 'Osun', 'Ondo', 'Ekiti'],
    keyCities: [
      { name: 'Lagos', searchQuery: 'Lagos, Nigeria' },
      { name: 'Ibadan, Oyo', searchQuery: 'Ibadan, Oyo State, Nigeria' },
      { name: 'Akure, Ondo', searchQuery: 'Akure, Ondo State, Nigeria' },
    ],
    deliveryPhase: 'Phase 2 — Express 24–48hr Interstate Partner Delivery',
    beautyFocus: 'Dermatological Sebamed washes, St. Ives & Dove body glow, boho curls & 24K White perfume',
  },
  {
    id: 'north-central',
    name: 'North-Central',
    states: ['FCT Abuja', 'Kwara', 'Kogi', 'Benue', 'Nasarawa', 'Niger', 'Plateau'],
    keyCities: [
      { name: 'Abuja (FCT)', searchQuery: 'Abuja, Federal Capital Territory, Nigeria' },
      { name: 'Ilorin, Kwara', searchQuery: 'Ilorin, Kwara State, Nigeria' },
    ],
    deliveryPhase: 'Phase 2 — Abuja & Middle Belt Express Dispatch',
    beautyFocus: 'Rich shea body milks for dry seasons, pure oil perfumes, ORS & Mega Growth hair care',
  },
  {
    id: 'north-west',
    name: 'North-West',
    states: ['Kano', 'Kaduna', 'Katsina', 'Sokoto', 'Kebbi', 'Zamfara', 'Jigawa'],
    keyCities: [
      { name: 'Kaduna', searchQuery: 'Kaduna, Nigeria' },
      { name: 'Kano', searchQuery: 'Kano, Nigeria' },
    ],
    deliveryPhase: 'Phase 3 — Nationwide Air & Park Dispatch Network',
    beautyFocus: 'Concentrated 3ml oil perfumes, nourishing Sebamed body milks, raw black soap & family essentials',
  },
  {
    id: 'north-east',
    name: 'North-East',
    states: ['Bauchi', 'Gombe', 'Adamawa', 'Taraba', 'Borno', 'Yobe'],
    keyCities: [
      { name: 'Bauchi', searchQuery: 'Bauchi, Nigeria' },
      { name: 'Yola, Adamawa', searchQuery: 'Yola, Adamawa State, Nigeria' },
    ],
    deliveryPhase: 'Phase 3 — Nationwide Partner Hub Dispatch',
    beautyFocus: 'Intense hydration creams, 24K White & oud fragrances, everyday hygiene & sanitary care',
  },
];

export const AD_PLATFORMS: AdPlatform[] = [
  {
    id: 'jiji-ng',
    name: 'Jiji.ng Health & Beauty',
    category: 'Nigerian Marketplace',
    reachLabel: '10M+ monthly Nigerian shoppers',
    bestZones: 'All 36 States + FCT (Enugu, Lagos, Abuja, Rivers)',
    submitUrl: 'https://jiji.ng/health-and-beauty',
    description:
      'Nigeria’s highest-intent classifieds marketplace where buyers actively search for Sebamed, Darling Superstar braids, perfumes, and skincare in Enugu State and nationwide.',
    recommendedAdHeadline: 'Original Sebamed, Darling 82" Braids & Perfumes — Nonnies Collection New Haven, Enugu',
    recommendedAdCopy:
      'Stop buying fake skincare! Shop 100% genuine Sebamed pH 5.5, St. Ives, Dove, Mega Growth, ORS Olive Oil, Darling Superstar 82" attachments, 24K White perfume & Molped pads at Nonnies Collection, No 4 Chime Avenue, New Haven, Enugu, Enugu State. Browse our full online catalog today!',
  },
  {
    id: 'bellanaija-style',
    name: 'BellaNaija & BellaNaija Style',
    category: 'Lifestyle Media',
    reachLabel: 'Premier Nigerian women’s beauty audience',
    bestZones: 'South-East, South-West, South-South & Abuja',
    submitUrl: 'https://www.bellanaija.com/advertise/',
    description:
      'Reach fashion-forward Nigerian women planning owambes, skincare glow-ups, and bridal beauty routines with editorial feature spotlights and sponsored banners.',
    recommendedAdHeadline: 'Meet Nonnies Collection: Enugu’s Colorful One-Stop Beauty & Glow Boutique',
    recommendedAdCopy:
      'From dermatologist-loved Sebamed and raw African Black Soap to Boho curls, 24-hour matte lips, and signature Oud scents — discover Nonnies Collection at No 4 Chime Avenue, New Haven, Enugu, with an AI Beauty Advisor that helps you pick the perfect product every time.',
  },
  {
    id: 'nairaland-ads',
    name: 'Nairaland Beauty & Fashion Banner Ads',
    category: 'Nigerian Marketplace',
    reachLabel: '3M+ Nigerian forum members',
    bestZones: 'Nationwide (All 6 Geopolitical Zones)',
    submitUrl: 'https://www.nairaland.com/campaign',
    description:
      'Targeted rectangular ad banners placed directly inside Nairaland’s Fashion, Romance, and Health sections for cost-effective clicks across every Nigerian state.',
    recommendedAdHeadline: 'Confused Between Skincare or Hair Products? Shop Nonnies Collection!',
    recommendedAdCopy:
      'Nonnies Collection (No 4 Chime Avenue, New Haven, Enugu, Enugu State) stocks authentic body washes, relaxers, Darling & X-Pression attachments, perfumes, pads & daily essentials. Use our free online Beauty Advisor to compare products before you buy!',
  },
  {
    id: 'pulse-nigeria',
    name: 'Pulse Nigeria Lifestyle & Deals',
    category: 'Lifestyle Media',
    reachLabel: 'Young urban Nigerian women & campus shoppers',
    bestZones: 'Enugu, Lagos, Port Harcourt, Awka, Abuja, Kano',
    submitUrl: 'https://www.pulse.ng/advertise',
    description:
      'Ideal for vibrant reels, carousel ads, and sponsored beauty shopping guides targeting university students, young professionals, and trend-conscious shoppers.',
    recommendedAdHeadline: 'Glow Smarter: 6 Beauty Must-Haves Trending at Nonnies Collection',
    recommendedAdCopy:
      'Whether you need St. Ives citrus glow, Adorable Bouncy Curl for your next knotless braids, or Romantic May 24hr matte lips — explore Nonnies Collection online and visit us at No 4 Chime Avenue, New Haven, Enugu, Enugu State.',
  },
  {
    id: 'instagram-tiktok-naija',
    name: 'Instagram & TikTok Naija Beauty Reels',
    category: 'Social Broadcast',
    reachLabel: 'High-engagement visual discovery across Nigeria',
    bestZones: 'Enugu, Anambra, Imo, Rivers, Lagos, Abuja',
    submitUrl: 'https://business.instagram.com/advertising',
    description:
      'Showcase shelf tours, "Pack a Beauty Bag With Me" reels, and side-by-side product comparisons using real photos and short clips from No 4 Chime Avenue, New Haven.',
    recommendedAdHeadline: 'POV: You Found the Most Stocked Beauty Shop in New Haven, Enugu ✨',
    recommendedAdCopy:
      'Wall-to-wall Darling 82" Kanekalon, original Sebamed, 24K White Oud, Riggs Dynamo, Romantic May matte lips & everyday essentials! Tap the link in bio to explore Nonnies Collection & chat with our AI Beauty Advisor 24/7.',
  },
  {
    id: 'google-business-ng',
    name: 'Google Business Profile & Google Maps Ads',
    category: 'Local Discovery',
    reachLabel: 'High-intent "beauty shop near me" searches',
    bestZones: 'New Haven, Independence Layout, GRA Enugu, Nsukka & Enugu State',
    submitUrl: 'https://business.google.com/',
    description:
      'Capture women actively searching "cosmetics shop near me", "where to buy Sebamed in Enugu", or "braiding hair New Haven" with verified directions right to No 4 Chime Avenue.',
    recommendedAdHeadline: 'Nonnies Collection — No 4 Chime Avenue, New Haven, Enugu',
    recommendedAdCopy:
      'Open Mon–Sat 8:30 AM–7:30 PM & Sun 1:00 PM–6:30 PM. Genuine skincare, wigs, braiding attachments, perfumes, makeup, sanitary pads & daily care. Tap Directions on Google Maps!',
  },
  {
    id: 'whatsapp-broadcast',
    name: 'WhatsApp Business Status & Community Broadcast',
    category: 'Social Broadcast',
    reachLabel: 'Direct word-of-mouth across Nigerian contacts',
    bestZones: 'South-East, South-South, South-West & North',
    submitUrl: 'https://business.whatsapp.com/',
    description:
      'Turn happy customers into evangelists! Share new shelf arrivals, restock alerts, and direct links to the Nonnies Collection website on WhatsApp Status & women’s groups.',
    recommendedAdHeadline: 'Fresh Restock Alert at Nonnies Collection! 💖',
    recommendedAdCopy:
      'Sisters! Our new Nonnies Collection website is LIVE 🌸 Browse all our Sebamed skincare, Darling 82" attachments, Mega Growth & ORS relaxers, 24K White perfumes, matte lipsticks & Molped pads, compare products with our smart Beauty Advisor, and locate us easily at No 4 Chime Avenue, New Haven, Enugu!',
  },
];

export function getDepartmentBySlug(slug: string): DepartmentInfo | undefined {
  return DEPARTMENTS.find((d) => d.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
