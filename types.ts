export interface Dish {
  id: string;
  name: string;
  description: string;
  image: string;
  tags: string[]; // e.g., 'Spicy', 'Veg', 'Non-Veg'
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  source: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}