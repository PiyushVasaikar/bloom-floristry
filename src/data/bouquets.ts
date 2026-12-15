export interface FloatingPetal {
  id: string;
  src: string;
  x: number;
  y: number;
  size: number;
  rotate: number;
  depth: number;
  floatY: number;
  floatDuration: number;
  scatterX: number;
  scatterY: number;
}

export interface BouquetSpec {
  id: string;
  index: string;
  eyebrow: string;
  headlineTop: string;
  headlineEmphasis: string;
  subtitle: string;
  name: string;
  stems: string[];
  price: number;
  bouquetImage: string;
  petalImage: string;
  theme: {
    bgGradient: string;
    radialGlow: string;
    cardBg: string;
    isLight: boolean;
    accent: string;
    accentText: string;
    dotColor: string;
  };
  petals: FloatingPetal[];
}

export const BOUQUETS: BouquetSpec[] = [
  {
    id: 'roses',
    index: '01',
    eyebrow: 'ETERNAL PASSION',
    headlineTop: 'LOVE IN FULL',
    headlineEmphasis: 'bloom.',
    subtitle: 'Some feelings are too beautiful for words.',
    name: 'Velvet Crimson Roses',
    stems: ['24 Ecuadorian Red Roses', 'Crimson Satin Ribbon', 'Warm Parchment Wrap'],
    price: 125,
    bouquetImage: './images/bouquets/roses.png',
    petalImage: './images/petals/petal-rose-a.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 65% 48%, #9B162B 0%, #610916 54%, #2B0308 100%)',
      radialGlow: 'rgba(225, 45, 72, 0.35)',
      cardBg: 'linear-gradient(160deg, #861123 0%, #42050D 100%)',
      isLight: false,
      accent: '#F9D2DA',
      accentText: '#3A040C',
      dotColor: '#FF708D',
    },
    petals: [
      { id: 'r1', src: './images/petals/petal-rose.png', x: -240, y: -155, size: 78, rotate: -22, depth: 1.4, floatY: 16, floatDuration: 3.6, scatterX: -360, scatterY: -220 },
      { id: 'r2', src: './images/petals/petal-rose.png', x: 220, y: -175, size: 72, rotate: 38, depth: 1.5, floatY: 18, floatDuration: 4.1, scatterX: 340, scatterY: -240 },
      { id: 'r3', src: './images/petals/petal-rose.png', x: -210, y: 120, size: 84, rotate: 112, depth: 1.2, floatY: 14, floatDuration: 3.9, scatterX: -320, scatterY: 200 },
      { id: 'r4', src: './images/petals/petal-rose.png', x: 235, y: 115, size: 68, rotate: -65, depth: 1.6, floatY: 15, floatDuration: 3.3, scatterX: 350, scatterY: 180 },
    ],
  },
  {
    id: 'peonies',
    index: '02',
    eyebrow: 'BLUSH ROMANCE',
    headlineTop: 'SOFTNESS IN EVERY',
    headlineEmphasis: 'petal.',
    subtitle: 'A whisper of tenderness, a blush of grace.',
    name: 'Blush Garden Peonies',
    stems: ['16 Coral & Blush Peonies', 'Garden Spray Roses', 'Silk Blush Ribbon'],
    price: 138,
    bouquetImage: './images/bouquets/peonies.png',
    petalImage: './images/petals/petal-peony-a.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 65% 48%, #FDECEF 0%, #F6D2DC 56%, #E8B1C1 100%)',
      radialGlow: 'rgba(255, 255, 255, 0.72)',
      cardBg: 'linear-gradient(160deg, #FBE2E8 0%, #E7B2C2 100%)',
      isLight: true,
      accent: '#3A1420',
      accentText: '#FFF4F6',
      dotColor: '#D96D8E',
    },
    petals: [
      { id: 'p1', src: './images/petals/petal-peony.png', x: -235, y: -150, size: 80, rotate: -18, depth: 1.4, floatY: 15, floatDuration: 3.8, scatterX: -350, scatterY: -210 },
      { id: 'p2', src: './images/petals/petal-peony.png', x: 215, y: -170, size: 70, rotate: 42, depth: 1.5, floatY: 18, floatDuration: 4.0, scatterX: 330, scatterY: -230 },
      { id: 'p3', src: './images/petals/petal-peony.png', x: -215, y: 125, size: 82, rotate: 95, depth: 1.2, floatY: 13, floatDuration: 3.5, scatterX: -310, scatterY: 200 },
      { id: 'p4', src: './images/petals/petal-peony.png', x: 230, y: 110, size: 68, rotate: -55, depth: 1.6, floatY: 16, floatDuration: 3.2, scatterX: 340, scatterY: 185 },
    ],
  },
  {
    id: 'sunflowers',
    index: '03',
    eyebrow: 'GOLDEN RADIANCE',
    headlineTop: 'SEND A LITTLE',
    headlineEmphasis: 'sunshine.',
    subtitle: 'Happiness grows wherever you plant it.',
    name: 'Sunlit Meadow Sunflowers',
    stems: ['12 Golden Sunflowers', 'Fresh Meadow Foliage', 'Saffron Silk Bow'],
    price: 98,
    bouquetImage: './images/bouquets/sunflowers.png',
    petalImage: './images/petals/petal-sunflower-a.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 65% 48%, #FFF7DC 0%, #F7E19C 55%, #E7C15A 100%)',
      radialGlow: 'rgba(255, 248, 210, 0.72)',
      cardBg: 'linear-gradient(160deg, #FDF0C4 0%, #E7C25D 100%)',
      isLight: true,
      accent: '#2B2006',
      accentText: '#FFF8E2',
      dotColor: '#D99B16',
    },
    petals: [
      { id: 's1', src: './images/petals/petal-sunflower.png', x: -235, y: -145, size: 76, rotate: -24, depth: 1.4, floatY: 16, floatDuration: 3.5, scatterX: -350, scatterY: -215 },
      { id: 's2', src: './images/petals/petal-sunflower.png', x: 225, y: -165, size: 70, rotate: 35, depth: 1.5, floatY: 17, floatDuration: 4.1, scatterX: 340, scatterY: -230 },
      { id: 's3', src: './images/petals/petal-sunflower.png', x: -205, y: 130, size: 80, rotate: 110, depth: 1.2, floatY: 14, floatDuration: 3.8, scatterX: -315, scatterY: 205 },
      { id: 's4', src: './images/petals/petal-sunflower.png', x: 230, y: 120, size: 66, rotate: -60, depth: 1.6, floatY: 15, floatDuration: 3.3, scatterX: 345, scatterY: 185 },
    ],
  },
  {
    id: 'lavender',
    index: '04',
    eyebrow: 'SERENE TWILIGHT',
    headlineTop: 'BEAUTY IN THE',
    headlineEmphasis: 'quiet.',
    subtitle: 'A moment of calm wrapped in violet.',
    name: 'Provence Twilight Lavender',
    stems: ['Wild English Lavender', 'Violet Lisianthus', 'Lilac Satin Ribbon'],
    price: 112,
    bouquetImage: './images/bouquets/lavender.png',
    petalImage: './images/petals/petal-lavender-a.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 65% 48%, #6A4EA8 0%, #3E2773 54%, #1B0F38 100%)',
      radialGlow: 'rgba(176, 146, 255, 0.36)',
      cardBg: 'linear-gradient(160deg, #5C4199 0%, #26164D 100%)',
      isLight: false,
      accent: '#E4D8FF',
      accentText: '#1F123E',
      dotColor: '#B598FF',
    },
    petals: [
      { id: 'l1', src: './images/petals/petal-lavender.png', x: -235, y: -155, size: 86, rotate: -20, depth: 1.4, floatY: 16, floatDuration: 3.6, scatterX: -360, scatterY: -220 },
      { id: 'l2', src: './images/petals/petal-lavender.png', x: 220, y: -175, size: 78, rotate: 30, depth: 1.5, floatY: 18, floatDuration: 4.0, scatterX: 335, scatterY: -235 },
      { id: 'l3', src: './images/petals/petal-lavender.png', x: -210, y: 125, size: 88, rotate: 115, depth: 1.2, floatY: 14, floatDuration: 3.9, scatterX: -320, scatterY: 195 },
      { id: 'l4', src: './images/petals/petal-lavender.png', x: 230, y: 115, size: 72, rotate: -55, depth: 1.6, floatY: 15, floatDuration: 3.4, scatterX: 345, scatterY: 185 },
    ],
  },
  {
    id: 'lilies',
    index: '05',
    eyebrow: 'PURE GRACE',
    headlineTop: 'PURITY IN EVERY',
    headlineEmphasis: 'bloom.',
    subtitle: 'Timeless elegance, effortlessly serene.',
    name: 'Ivory Casablanca Lilies',
    stems: ['White Oriental Lilies', 'Silver Dollar Eucalyptus', 'Champagne Silk Bow'],
    price: 132,
    bouquetImage: './images/bouquets/lilies.png',
    petalImage: './images/petals/petal-lily-a.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 65% 48%, #F7F8F3 0%, #E3E7DA 56%, #C8D0BD 100%)',
      radialGlow: 'rgba(255, 255, 255, 0.78)',
      cardBg: 'linear-gradient(160deg, #F0F3E9 0%, #CBD4C1 100%)',
      isLight: true,
      accent: '#1E2A1D',
      accentText: '#F7F8F3',
      dotColor: '#6D8567',
    },
    petals: [
      { id: 'w1', src: './images/petals/petal-lily.png', x: -235, y: -150, size: 84, rotate: -18, depth: 1.4, floatY: 16, floatDuration: 3.7, scatterX: -355, scatterY: -215 },
      { id: 'w2', src: './images/petals/petal-lily.png', x: 220, y: -165, size: 74, rotate: 34, depth: 1.5, floatY: 17, floatDuration: 4.1, scatterX: 335, scatterY: -230 },
      { id: 'w3', src: './images/petals/petal-lily.png', x: -210, y: 125, size: 86, rotate: 105, depth: 1.2, floatY: 13, floatDuration: 3.8, scatterX: -315, scatterY: 195 },
      { id: 'w4', src: './images/petals/petal-lily.png', x: 230, y: 115, size: 70, rotate: -58, depth: 1.6, floatY: 15, floatDuration: 3.3, scatterX: 345, scatterY: 185 },
    ],
  },
  {
    id: 'tulips',
    index: '06',
    eyebrow: 'CORAL DAWN',
    headlineTop: 'EVERY MOMENT DESERVES',
    headlineEmphasis: 'flowers.',
    subtitle: "Celebrate life's vibrant little chapters.",
    name: 'Coral Sunset Tulips',
    stems: ['20 Dutch Coral Tulips', 'Peach Ranunculus', 'Terracotta Silk Ribbon'],
    price: 118,
    bouquetImage: './images/bouquets/tulips.png',
    petalImage: './images/petals/petal-tulip-a.png',
    theme: {
      bgGradient: 'radial-gradient(circle at 65% 48%, #FFF3EC 0%, #F7D4C3 55%, #E7AE95 100%)',
      radialGlow: 'rgba(255, 240, 232, 0.72)',
      cardBg: 'linear-gradient(160deg, #FDE7DC 0%, #E7AE95 100%)',
      isLight: true,
      accent: '#2D140B',
      accentText: '#FFF3EC',
      dotColor: '#E86C4A',
    },
    petals: [
      { id: 't1', src: './images/petals/petal-tulip.png', x: -235, y: -150, size: 78, rotate: -20, depth: 1.4, floatY: 15, floatDuration: 3.6, scatterX: -355, scatterY: -215 },
      { id: 't2', src: './images/petals/petal-tulip.png', x: 220, y: -170, size: 72, rotate: 38, depth: 1.5, floatY: 18, floatDuration: 4.0, scatterX: 335, scatterY: -235 },
      { id: 't3', src: './images/petals/petal-tulip.png', x: -210, y: 125, size: 82, rotate: 108, depth: 1.2, floatY: 14, floatDuration: 3.8, scatterX: -320, scatterY: 200 },
      { id: 't4', src: './images/petals/petal-tulip.png', x: 230, y: 115, size: 68, rotate: -62, depth: 1.6, floatY: 15, floatDuration: 3.3, scatterX: 345, scatterY: 185 },
    ],
  },
];

export const BOUQUET_SIZES = [
  { id: 'petite', label: 'Petite', stems: '12 stems', multiplier: 0.8 },
  { id: 'signature', label: 'Signature', stems: '20 stems', multiplier: 1.0 },
  { id: 'grand', label: 'Grand', stems: '36 stems', multiplier: 1.45 },
] as const;
