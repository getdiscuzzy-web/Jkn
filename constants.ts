import { Dish, Testimonial, NavLink } from './types';

export const PHONE_NUMBER = "+91-92114-81648";
export const PHONE_DISPLAY = "+91-92114-81648";
export const ADDRESS = "M-5, 2nd Floor, M Block Market, GK-2, New Delhi";
export const MAP_LINK = "https://goo.gl/maps/placeholder"; // Using placeholder for demo
export const MENU_LINK = "/gk-2-food-menu/";

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Jhol Momo',
    description: 'Steamed momos submerged in a fragrant, spicy sesame-tomato soy-broth. The ultimate comfort.',
    image: 'https://picsum.photos/seed/momo/600/400',
    tags: ['Spicy', 'Signature']
  },
  {
    id: '2',
    name: 'Thukpa (Yeti Special)',
    description: 'Hearty noodle soup with fresh vegetables and choice of protein. Warmth in a bowl.',
    image: 'https://picsum.photos/seed/thukpa/600/400',
    tags: ['Comfort', 'Soup']
  },
  {
    id: '3',
    name: 'Thakali Thali',
    description: 'Traditional Nepali platter with rice, choice of curry, dal, spinach, pickle, and curd.',
    image: 'https://picsum.photos/seed/thali/600/400',
    tags: ['Platter', 'Traditional']
  },
  {
    id: '4',
    name: 'Ema Datchi',
    description: 'Bhutan’s national dish. Chili peppers and cheese stew. Fragrant, spicy, and unique.',
    image: 'https://picsum.photos/seed/datchi/600/400',
    tags: ['Spicy', 'Cheesy']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    text: "The Jhol Momos transport you straight to Kathmandu. Best Himalayan food in Delhi, hands down.",
    author: "Arjun K.",
    source: "Zomato Review"
  },
  {
    id: '2',
    text: "Beautiful earthy interiors and the Thukpa is a hug in a bowl. Perfect winter dinner spot.",
    author: "Simran D.",
    source: "Google Review"
  },
  {
    id: '3',
    text: "Finally, authentic Thakali in GK-2. The service is as warm as the food.",
    author: "Rohan M.",
    source: "TripAdvisor"
  }
];

export const NAV_LINKS: NavLink[] = [
  { name: 'Menu', href: '#menu' },
  { name: 'Experience', href: '#experience' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];