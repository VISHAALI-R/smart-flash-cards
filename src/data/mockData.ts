import { CardCategory, FlashCardItem } from '../types';

export const CATEGORIES_DATA: CardCategory[] = [
  {
    id: 'animals',
    name: 'Animals',
    iconImage: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&auto=format&fit=crop&q=80', // Male Lion
  },
  {
    id: 'food',
    name: 'Food',
    iconImage: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&auto=format&fit=crop&q=80', // Red Apple
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    iconImage: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&auto=format&fit=crop&q=80', // Yellow Bus
  },
  {
    id: 'objects',
    name: 'Objects',
    iconImage: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400&auto=format&fit=crop&q=80', // Classic Wooden Chair
  },
  {
    id: 'people',
    name: 'People',
    iconImage: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=400&auto=format&fit=crop&q=80', // Smiling Boy Avatar
  },
  {
    id: 'places',
    name: 'Places',
    iconImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&auto=format&fit=crop&q=80', // Park Landscape
  },
];

export const ANIMALS_DATA: FlashCardItem[] = [
  {
    id: 'dog',
    name: 'Dog',
    category: 'Animals',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80', // Golden Retriever
    group: 'Mammals',
    use: 'Pet / Companion',
    action: 'Barks, Runs, Plays',
    properties: 'Furry, Four Legs',
    location: 'House / Yard',
    association: 'Loyal, Friendly',
  },
  {
    id: 'cat',
    name: 'Cat',
    category: 'Animals',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80', // Tabby Cat
    group: 'Mammals',
    use: 'Pet / Companion',
    action: 'Meows, Purrs, Climbs',
    properties: 'Furry, Whiskers',
    location: 'House / Indoors',
    association: 'Independent, Curious',
  },
  {
    id: 'elephant',
    name: 'Elephant',
    category: 'Animals',
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=400&auto=format&fit=crop&q=80', // African Elephant
    group: 'Mammals',
    use: 'Wild Animal',
    action: 'Trumpets, Walks',
    properties: 'Trunk, Large Ears',
    location: 'Savannah / Forest',
    association: 'Strong, Wise',
  },
  {
    id: 'horse',
    name: 'Horse',
    category: 'Animals',
    image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&auto=format&fit=crop&q=80', // Horse
    group: 'Mammals',
    use: 'Riding / Companion',
    action: 'Gallops, Neighs',
    properties: 'Mane, Hooves',
    location: 'Farm / Stable',
    association: 'Fast, Graceful',
  },
  {
    id: 'bird',
    name: 'Bird',
    category: 'Animals',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400&auto=format&fit=crop&q=80', // Bluebird
    group: 'Aves',
    use: 'Wild Animal',
    action: 'Flies, Chirps',
    properties: 'Feathers, Wings',
    location: 'Trees / Sky',
    association: 'Free, Melodic',
  },
  {
    id: 'rabbit',
    name: 'Rabbit',
    category: 'Animals',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&auto=format&fit=crop&q=80', // Bunny Rabbit
    group: 'Mammals',
    use: 'Pet / Wild',
    action: 'Hops, Nibbles',
    properties: 'Long Ears, Soft Fur',
    location: 'Burrow / Garden',
    association: 'Gentle, Quick',
  },
];
