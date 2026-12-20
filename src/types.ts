export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: 'vegetables' | 'fruits' | 'bakery';
};

export const products: Product[] = [
  { id: 1, name: 'Томаты', price: 2.5, stock: 10, category: 'vegetables' },
  { id: 2, name: 'Огурцы', price: 1.5, stock: 0, category: 'vegetables' },
  { id: 3, name: 'Авокадо', price: 8.3, stock: 5, category: 'fruits' },
  { id: 4, name: 'Яблоки', price: 1.5, stock: 12, category: 'fruits' },
  { id: 5, name: 'Бананы', price: 2.0, stock: 8, category: 'fruits' },
];

