import { useState } from "react";
import PLANTS from "./data";
import Plants from "./Plants";
import Cart from "./Cart";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plantId) {
    setCart((totalCart) => {
      if (totalCart.find((item) => item.id === plantId)) {
        return totalCart.map((item) =>
          item.id === plantId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      const plantToAdd = PLANTS.find((plant) => plant.id === plantId);
      return [...totalCart, { ...plantToAdd, quantity: 1 }];
    });
  }

  function increase(plantId) {
    setCart((totalCart) =>
      totalCart.map((item) =>
        item.id === plantId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decrease(plantId) {
    setCart((totalCart) =>
      totalCart
        .map((item) =>
          item.id === plantId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <>
      <h1>Proper Plants</h1>
      <Plants plants={PLANTS} addToCart={addToCart} cart={cart} />
      <Cart cart={cart} increase={increase} decrease={decrease} />
    </>
  );
}
