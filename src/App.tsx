import { products } from './types';
import { Shelf } from './components/Shelf';

export function App() {
  const vegetables = products.filter((item) => item.category === 'vegetables');
  const fruits = products.filter((item) => item.category === 'fruits');
  const bakery = products.filter((item) => item.category === 'bakery'); // пустой массив

  return (
    <main>
      <Shelf title="Овощи" items={vegetables} />
      <Shelf title="Фрукты" items={fruits} />
      {}
      <Shelf title="Выпечка" items={bakery} />
    </main>
  );
}

export default App;
