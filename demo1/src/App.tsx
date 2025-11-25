import { useState } from "react";
import DisplayItems from "./Items";
import DisplayCart from "./Cart";

function App() {
  const menuItems = [
    { id: "1", name: "Coffee", price: 3.5 },
    { id: "2", name: "Bagel", price: 2.75 },
    { id: "3", name: "Cake", price: 4.25 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((Cart) => {
        return [...Cart, { ...item, quantity: 1 }];
    });
  };

  return (
    <div className="app-container">
      <h1>Coffee Shop POS</h1>
      <DisplayItems menuItems={menuItems} addToCart={addToCart} />
      <h1>Cart</h1>
      <DisplayCart cart={cart} />
    </div>
  );
}

export default App;