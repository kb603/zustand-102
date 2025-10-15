type Product = {
  id: number;
  name: string;
  description: string;
};

interface CartProps {
  cart: Product[];
  setCart: (cart: Product[]) => void;
}

export default function Cart({ cart, setCart }: CartProps) {
  return (
    <div>
      <h2>Cart</h2>
      {cart.map((product) => (
        <div key={product.id}>
          <span>{product.name}</span>
          <button
            onClick={() =>
              setCart(
                cart.filter((productItem) => productItem.id !== product.id)
              )
            }
          >
            Remove
          </button>
        </div>
      ))}
      {cart.length === 0 && (
        <button onClick={() => setCart([])}>Clear Cart</button>
      )}
    </div>
  );
}
