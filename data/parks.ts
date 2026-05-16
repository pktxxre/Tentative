export interface Park {
  id: string;
  name: string;
  state: string;
  description: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
}

export const parks: Park[] = [
  {
    id: 'yosemite',
    name: 'Yosemite National Park',
    state: 'California',
    description: 'Home to iconic granite cliffs, giant sequoias, and breathtaking waterfalls.',
    imageUrl: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&q=80',
    rating: 4.2,
    reviewCount: 127,
  },
  {
    id: 'glacier',
    name: 'Glacier National Park',
    state: 'Montana',
    description: 'Over a million acres of rugged wilderness, pristine lakes, and diverse wildlife.',
    imageUrl: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80',
    rating: 4.5,
    reviewCount: 89,
  },
  {
    id: 'grand-teton',
    name: 'Grand Teton National Park',
    state: 'Wyoming',
    description: 'Dramatic mountain scenery with the jagged Teton Range rising above Jackson Hole.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    rating: 4.3,
    reviewCount: 74,
  },
  {
    id: 'olympic',
    name: 'Olympic National Park',
    state: 'Washington',
    description: 'A diverse ecosystem spanning old-growth rainforest, rugged coastline, and glaciated peaks.',
    imageUrl: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80',
    rating: 4.1,
    reviewCount: 62,
  },
  {
    id: 'grand-canyon',
    name: 'Grand Canyon National Park',
    state: 'Arizona',
    description: "One of the world's greatest natural wonders, carved by the Colorado River over millions of years.",
    imageUrl: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800&q=80',
    rating: 4.0,
    reviewCount: 203,
  },
  {
    id: 'mount-rainier',
    name: 'Mount Rainier National Park',
    state: 'Washington',
    description: 'An active stratovolcano surrounded by subalpine meadows, wildflowers, and ancient forests.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    rating: 4.4,
    reviewCount: 55,
  },
];
