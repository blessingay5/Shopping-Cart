import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  const [cart, setCart] = useState([]);

  // Sum all item quantities so the Navbar badge shows total units, not just unique rows
  const cartCount = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  function addToCart(product, quantityToAdd) {
    const cleanQuantity = Number(quantityToAdd);

    // Guard against 0, negative numbers, or non-numeric input
    if (!Number.isFinite(cleanQuantity) || cleanQuantity < 1) {
      return;
    }

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      // If the product is already in the cart, increase its quantity
      if (existingItem) {
        return currentCart.map((item) => {
          if (item.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + cleanQuantity,
            };
          }
          return item;
        });
      }

      // Otherwise append a lean cart item object
      const newItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: cleanQuantity,
      };

      return [...currentCart, newItem];
    });
  }

  function updateQuantity(productId, nextQuantity) {
    const cleanQuantity = Number(nextQuantity);

    if (!Number.isFinite(cleanQuantity)) {
      return;
    }

    // Remove the item if quantity drops to 0 or below
    if (cleanQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCart((currentCart) => {
      return currentCart.map((item) => {
        if (item.id === productId) {
          return {
            ...item,
            quantity: cleanQuantity,
          };
        }
        return item;
      });
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) => {
      return currentCart.filter((item) => item.id !== productId);
    });
  }

  const outletContext = {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
  };

  return (
    <div className="app-shell">
      <Navbar cartCount={cartCount} />
      <main className="main-content">
        <Outlet context={outletContext} />
      </main>
    </div>
  );
}

export default App;