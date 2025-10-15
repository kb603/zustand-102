import { useState } from "react";

import "./App.css";
import ProductList from "./components/ProductList";
import { PRODUCTS } from "./components/Product";
import Cart from "./components/Cart";

type Product = {
  id: number;
  name: string;
  description: string;
};

function App() {
  const [cart, setCart] = useState<Product[]>([]);

  return (
    <>
      <div>
        <h3>Welcome to the store</h3>
        <ProductList products={PRODUCTS} setCart={setCart} />
        <Cart setCart={setCart} cart={cart} />
      </div>
    </>
  );
}

export default App;
