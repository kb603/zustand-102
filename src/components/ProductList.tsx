type Product = {
  id: number;
  name: string;
  description: string;
};

interface ProductListProps {
  products: Product[];
  setCart: (updater: (cart: Product[]) => Product[]) => void;
}

export default function ProductList({ products, setCart }: ProductListProps) {
  return (
    <div>
      {products?.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <button onClick={() => setCart((cart) => [...cart, product])}>
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}
