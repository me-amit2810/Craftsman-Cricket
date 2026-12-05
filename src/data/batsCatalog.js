import batUltimate from '../assets/bat-ultimate.jpg';
import batPlayer from '../assets/bat-player.jpg';
import batLimited from '../assets/hero.jpg';
import batGrade1 from '../assets/bat-grade1.jpg';
import batGrade2 from '../assets/bat-grade2.jpg';
import batProfile from '../assets/bat-profile.jpg';
import batHeroReal from '../assets/bat-hero-real.jpg';
import item1 from '../assets/item (2).png'
import item2 from '../assets/item (2).jpeg';
import item3 from '../assets/item (3).jpeg';
import item4 from '../assets/item (3).png';
import item5 from '../assets/item (4).jpeg';
import item6 from '../assets/item (5).jpeg';
import item7 from '../assets/item.jpeg';
import item8 from '../assets/item.png';
import item9 from '../assets/item (5).png';


// Official J S Wright English Willow Price List (₹ INR)
export const JS_WRIGHT_ENGLISH_WILLOW_PRICES = [
  { edition: 'Ultimate Edition', price: 38800, tag: 'Masterpiece (Top 0.1%)', grains: '12-16 Straight Grains', image: batUltimate },
  { edition: 'Players Edition',  price: 24800, tag: 'Pro Player Choice',    grains: '9-12 Pro Grains',      image: batPlayer },
  { edition: 'Limited Edition',  price: 18800, tag: 'Limited Batch',        grains: '7-10 Clear Grains',    image: batLimited },
  { edition: 'Grade 1',          price: 12800, tag: 'Performance Grade 1',  grains: '6-8 Clean Grains',     image: batGrade1 },
  { edition: 'Grade 2',          price: 8800,  tag: 'Artisan Grade 2',      grains: '5-7 Solid Grains',     image: batGrade2 },
];

// Official Kashmir Willow Price List (₹ INR)
export const KASHMIR_WILLOW_PRICES = [
  { edition: 'Players Grade',   price: 5500, tag: 'Top Kashmir Grade',   grains: 'Seasoned Cleft', image: batProfile },
  { edition: 'Limited Edition', price: 4500, tag: 'League Edition',      grains: 'Selected Cleft', image: batHeroReal },
  { edition: 'Grade 1',         price: 3500, tag: 'Club Grade 1',        grains: 'Air-dried Cleft',image: batGrade1 },
  { edition: 'Grade 2',         price: 2500, tag: 'Training Grade 2',    grains: 'Standard Cleft', image: batGrade2 },
];

export const BATS_CATALOG = [
  {
    id: 'ew-ultimate',
    title: 'Craftsman Ultimate Edition J S Wright English Willow',
    category: 'English Willow',
    willowType: 'J S Wright English Willow',
    price: 38800,
    oldPrice: 45000,
    rating: 5.0,
    reviewsCount: 64,
    tag: 'Ultimate Edition (Top 0.1%)',
    stockText: 'Only 1 Left',
    description: 'Hand-selected J S Wright English Willow cleft. 12-16 ultra-straight narrow grains, zero blemishes, 42mm massive power edges, supreme balance and monster power.',
    image: item2,
    specs: ['J S Wright English Willow', '12-16 Straight Grains', '42mm Power Edges', 'Semi-Oval 12-Piece Cane Handle', 'Hand-rubbed Gold Wax Finish']
  },
  {
    id: 'ew-player',
    title: 'Craftsman Players Edition J S Wright English Willow',
    category: 'English Willow',
    willowType: 'J S Wright English Willow',
    price: 24800,
    oldPrice: 29999,
    rating: 4.9,
    reviewsCount: 52,
    tag: 'Players Edition',
    stockText: 'Only 2 Left',
    description: 'Custom-pressed J S Wright Grade 1+ English Willow blade as used by international pro players. 9-12 clean straight grains, 40mm power profile, featherweight pickup.',
    image: item1,
    specs: ['J S Wright Grade 1+ Willow', '9-12 Straight Grains', '40mm Edges', 'Octopus Gold Grip', 'Player Profile Swell']
  },
  {
    id: 'ew-limited',
    title: 'Craftsman Limited Edition J S Wright English Willow',
    category: 'English Willow',
    willowType: 'J S Wright English Willow',
    price: 18800,
    oldPrice: 22500,
    rating: 4.9,
    reviewsCount: 41,
    tag: 'Limited Edition',
    stockText: 'In Stock',
    description: 'Premium J S Wright English Willow cleft. 7-10 clear grains, mid sweet spot, 39mm power edges for high-impact boundary hitting on all pitches.',
    image: item3,
    specs: ['J S Wright English Willow', '7-10 Clear Grains', '39mm Edges', 'Mid Sweet Spot', '12-Piece Cane Handle']
  },
  {
    id: 'ew-grade1',
    title: 'Craftsman Grade 1 J S Wright English Willow',
    category: 'English Willow',
    willowType: 'J S Wright English Willow',
    price: 12800,
    oldPrice: 15500,
    rating: 4.8,
    reviewsCount: 78,
    tag: 'Grade 1 English Willow',
    stockText: 'In Stock',
    description: 'High performance J S Wright Grade 1 English Willow cleft. 6-8 clean grains, sweet spot pressed for all-format T20 and 50-over match dominance.',
    image: item5,
    specs: ['J S Wright Grade 1 Willow', '6-8 Grains', '38mm Edges', 'Low-Mid Sweet Spot', 'Singapore Cane Handle']
  },
  {
    id: 'ew-grade2',
    title: 'Craftsman Grade 2 J S Wright English Willow',
    category: 'English Willow',
    willowType: 'J S Wright English Willow',
    price: 8800,
    oldPrice: 10999,
    rating: 4.7,
    reviewsCount: 93,
    tag: 'Grade 2 English Willow',
    stockText: 'In Stock',
    description: 'Air-dried J S Wright Grade 2 English Willow. Outstanding power response, long durability, and unmatched value for club & tournament cricketers.',
    image: item4,
    specs: ['J S Wright Grade 2 Willow', '5-7 Grains', '37mm Edges', 'Full Profile', 'Standard Oval Handle']
  },
  {
    id: 'kw-player',
    title: 'Craftsman Players Grade Kashmir Willow Bat',
    category: 'Kashmir Willow',
    willowType: 'Kashmir Willow',
    price: 5500,
    oldPrice: 6999,
    rating: 4.8,
    reviewsCount: 112,
    tag: 'Players Kashmir Grade',
    stockText: 'In Stock',
    description: 'Top tier air-dried Kashmir Willow cleft with full spine profile and rubber toe guard. Superior rebound power for leather ball club matches.',
    image: item6,
    specs: ['Seasoned Kashmir Willow', 'Full Spine Profile', 'Rubber Toe Guard', '12-Piece Cane Handle']
  },
  {
    id: 'kw-limited',
    title: 'Craftsman Limited Edition Kashmir Willow Bat',
    category: 'Kashmir Willow',
    willowType: 'Kashmir Willow',
    price: 4500,
    oldPrice: 5500,
    rating: 4.7,
    reviewsCount: 84,
    tag: 'Limited Kashmir Edition',
    stockText: 'In Stock',
    description: 'Selected Kashmir Willow cleft with wide sweet spot and thick power toe swell. Engineered for league matches and aggressive boundary hitting.',
    image: item7,
    specs: ['Selected Kashmir Willow', 'Thick Power Toe Swell', 'Mid Sweet Spot', 'Singapore Cane Handle']
  },
  {
    id: 'kw-grade1',
    title: 'Craftsman Grade 1 Kashmir Willow Bat',
    category: 'Kashmir Willow',
    willowType: 'Kashmir Willow',
    price: 3500,
    oldPrice: 4200,
    rating: 4.6,
    reviewsCount: 135,
    tag: 'Grade 1 Kashmir Willow',
    stockText: 'In Stock',
    description: 'Seasoned Grade 1 Kashmir Willow bat with rubber toe guard and textured grip. Ready for competitive club & academy matches.',
    image: item8,
    specs: ['Grade 1 Kashmir Willow', '36mm Edges', 'Toe Guard Protection', 'Cane Handle']
  },
  {
    id: 'kw-grade2',
    title: 'Craftsman Grade 2 Kashmir Willow Bat',
    category: 'Kashmir Willow',
    willowType: 'Kashmir Willow',
    price: 2500,
    oldPrice: 3200,
    rating: 4.5,
    reviewsCount: 160,
    tag: 'Grade 2 Kashmir Willow',
    stockText: 'In Stock',
    description: 'Durable seasoned Grade 2 Kashmir Willow bat, pre-knocked profile designed for academy training and leather ball match play.',
    image: item9,
    specs: ['Grade 2 Kashmir Willow', '35mm Edges', 'Pre-oiled & Knocked', 'Full Cane Handle']
  }
];
