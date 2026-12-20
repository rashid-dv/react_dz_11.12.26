type ProductCardProps =
{
  name: string;
  price: number;
  stock: number;
};

export function ProductCard({ name, price, stock }: ProductCardProps) {
  return (
    <article className="product-card">
      <h3>{name}</h3>
      <p>{price.toFixed(2)} $</p>
      <span>
        {stock > 0 ? `В наличии: ${stock}` : 'Нет в наличии'}
        </span>
    </article>
  );
}
