export interface DeckProduct {
  id: string;
  name: string;
  defaultSize: string;
  availableSizes: string[];
  price: number;
  image: string;
  accentColor: string;
  tagline: string;
  description: string;
  wheelbase: string;
  length: string;
  concave: string;
  proRider: string;
}

export interface GripOption {
  id: string;
  label: string;
  priceDelta: number;
  swatch: string;
}

export interface ApparelProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  sizes: string[];
  description: string;
  accent: string;
  badge: string;
}

export interface CartItem {
  uid: string;
  id: string;
  name: string;
  image?: string;
  size: string;
  grip?: string;
  isComplete?: boolean;
  unitPrice: number;
  quantity: number;
  accentColor: string;
}

export const GRIP_OPTIONS: GripOption[] = [
  { id: 'none', label: 'UNGRIPPED (DECK ONLY)', priceDelta: 0, swatch: '#C9B38C' },
  { id: 'black-mob', label: 'BLACK MOB GRIP (FREE)', priceDelta: 0, swatch: '#141414' },
  { id: 'clear-grip', label: 'CRYSTAL CLEAR GRIP (+$5)', priceDelta: 5, swatch: '#E8E8E4' },
  { id: 'kite-diecut', label: 'KITE DIE-CUT GRIP (+$8)', priceDelta: 8, swatch: '#E63B14' },
];

export const SIGNATURE_DECKS: DeckProduct[] = [
  {
    id: 'lightning-skull',
    name: 'LIGHTNING SKULL',
    defaultSize: '8.25"',
    availableSizes: ['8.0"', '8.125"', '8.25"', '8.5"'],
    price: 72,
    image: '/assets/deck-1.png',
    accentColor: '#2566A8',
    tagline: 'HIGH-VOLTAGE STREET SERIES',
    description:
      '7-ply cold-pressed Canadian hard rock maple finished in electric cobalt stain with screen-printed high-voltage skull artwork. Crisp, snappy pop built for ledges and stair sets.',
    wheelbase: '14.25"',
    length: '31.85"',
    concave: 'Medium-Steep',
    proRider: 'DEVON R.',
  },
  {
    id: 'barbed-green',
    name: 'BARBED GREEN',
    defaultSize: '8.0"',
    availableSizes: ['7.75"', '8.0"', '8.125"', '8.25"'],
    price: 72,
    image: '/assets/deck-2.png',
    accentColor: '#7CB538',
    tagline: 'ZINE COLLAGE EDITION',
    description:
      'Acid-lime veneer layered with halftone skate photography and razor-sharp barbed wire graphics. Narrower 8.0" profile built for technical flip tricks and fast street lines.',
    wheelbase: '14.0"',
    length: '31.5"',
    concave: 'Steep',
    proRider: 'KAI M.',
  },
  {
    id: 'eagle-kite',
    name: 'EAGLE KITE',
    defaultSize: '8.5"',
    availableSizes: ['8.125"', '8.25"', '8.5"', '8.75"'],
    price: 78,
    image: '/assets/deck-3.png',
    accentColor: '#D94426',
    tagline: 'FLAGSHIP PRO MODEL',
    description:
      'Our signature vermilion-stained wide cruiser and transition powerhouse. Features full-dip woodgrain reveal, hand-drawn eagle & kite crest, and reinforced nose/tail plies.',
    wheelbase: '14.5"',
    length: '32.2"',
    concave: 'Medium',
    proRider: 'JULES V.',
  },
  {
    id: 'tag-gold',
    name: 'TAG GOLD',
    defaultSize: '8.25"',
    availableSizes: ['8.0"', '8.25"', '8.38"', '8.5"'],
    price: 72,
    image: '/assets/deck-4.png',
    accentColor: '#D4A535',
    tagline: 'HANDSTYLE ARCHIVE SERIES',
    description:
      'Raw ochre-stained maple stamped with deep violet street tags and marker drips. Balanced symmetrical shape that feels broken-in from the first session.',
    wheelbase: '14.25"',
    length: '31.9"',
    concave: 'Medium-Steep',
    proRider: 'MARCO T.',
  },
  {
    id: 'punk-checker',
    name: 'PUNK CHECKER',
    defaultSize: '8.125"',
    availableSizes: ['7.875"', '8.0"', '8.125"', '8.25"'],
    price: 74,
    image: '/assets/deck-5.png',
    accentColor: '#C8357D',
    tagline: 'DIY STICKER-BOMB PRESS',
    description:
      'Hot magenta, electric cyan, and two-tone checkerboard collage inspired by 90s basement punk flyers. Tuned 8.125" sweet spot for all-terrain street skating.',
    wheelbase: '14.125"',
    length: '31.75"',
    concave: 'Medium',
    proRider: 'SORA K.',
  },
];

export const APPAREL_ITEMS: ApparelProduct[] = [
  {
    id: 'heavy-boxy-tee',
    name: '420GSM CONCRETE TEE',
    category: 'APPAREL // HEAVYWEIGHT',
    price: 48,
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Pigment-dyed raw concrete cotton jersey with puff-print KITE SKATE back hit.',
    accent: '#0D0D0D',
    badge: '420 GSM',
  },
  {
    id: 'shop-work-jacket',
    name: 'CANVAS CHORE JACKET',
    category: 'APPAREL // OUTERWEAR',
    price: 138,
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Triple-stitched 12oz duck canvas with vermilion bar-tack reinforcement & hidden skate tool pocket.',
    accent: '#E63B14',
    badge: '12OZ DUCK',
  },
  {
    id: 'kite-urethane-wheels',
    name: 'KITE 99A URETHANE WHEELS',
    category: 'HARDWARE // SET OF 4',
    price: 42,
    sizes: ['52MM', '53MM', '54MM', '56MM'],
    description: 'Flatspot-resistant conical street urethane poured in classic bone-cream.',
    accent: '#8A8982',
    badge: '99A FORMULA',
  },
];
