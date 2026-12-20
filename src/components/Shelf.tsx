import type { Product } from '../types';
import { ProductCard } from './ProductCard';


type ShelfProps = {
  title: string;
  items: Product[];
};

export function Shelf({ title, items }: ShelfProps) {
  return (
    <section className="shelf">
      <h2>{title}</h2>

      {items.length === 0 ? (
        <p>В этой категории пока нет товаров</p>
      ) : (
        <div className="shelf-grid">
          {items.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              price={item.price}
              stock={item.stock}
            />
          ))}
        </div>
      )}
    </section>
  );
}
