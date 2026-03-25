export type Page = 'home' | 'products' | 'experience' | 'story' | 'shop';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'original' | 'diet' | 'zero' | 'limited';
  flavorProfile: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dr Pepper Original',
    description: 'The authentic blend of 23 flavors that started it all.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
    category: 'original',
    flavorProfile: ['Cherry', 'Vanilla', 'Spices']
  },
  {
    id: '2',
    name: 'Dr Pepper Cherry',
    description: 'A smooth, sweet twist on the classic unique taste.',
    price: 2.19,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop',
    category: 'original',
    flavorProfile: ['Deep Cherry', 'Classic 23']
  },
  {
    id: '3',
    name: 'Dr Pepper Zero Sugar',
    description: 'All the 23 flavors you love, with zero calories.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1543251758-5fa21e6a059c?q=80&w=800&auto=format&fit=crop',
    category: 'zero',
    flavorProfile: ['Crisp', 'Classic 23']
  },
  {
    id: '4',
    name: 'Dark Berry Limited Edition',
    description: 'A mysterious blend of blackberries and black currants.',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
    category: 'limited',
    flavorProfile: ['Blackberry', 'Currant', 'Mystery']
  }
];
