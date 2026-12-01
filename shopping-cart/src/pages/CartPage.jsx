import { Link, useOutletContext } from "react-router-dom";
import CartItem from "../components/CartItem";

function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useOutletContext();

  const totalPrice = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <section className="cart-page cart-page--empty">
        <h1>Your Cart is Empty</h1>
        <p>Looks like you have not added any items yet.</p>
        <Link to="/shop" className="continue-shopping-btn">
          Browse Products
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Your Cart</h1>

      <div className="cart-items-list">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      <aside className="cart-summary">
        <h2>Order Summary</h2>
        <p className="cart-summary__total">
          Total: <strong>${totalPrice.toFixed(2)}</strong>
        </p>
        <button
          type="button"
          className="checkout-btn"
          onClick={() => alert("Checkout simulation complete!")}
        >
          Proceed to Checkout
        </button>
      </aside>
    </section>
  );
}

export default CartPage;