function CartItem({ item, onUpdateQuantity, onRemove }) {
  const itemSubtotal = (item.price * item.quantity).toFixed(2);

  function handleDecrease() {
    onUpdateQuantity(item.id, item.quantity - 1);
  }

  function handleIncrease() {
    onUpdateQuantity(item.id, item.quantity + 1);
  }

  function handleRemove() {
    onRemove(item.id);
  }

  return (
    <article className="cart-item">
      <img
        src={item.image}
        alt={item.title}
        className="cart-item__image"
      />

      <div className="cart-item__details">
        <h2 className="cart-item__title">{item.title}</h2>
        <p className="cart-item__unit-price">
          ${Number(item.price).toFixed(2)} each
        </p>

        <div className="cart-item__controls">
          <button
            type="button"
            onClick={handleDecrease}
            aria-label={`Decrease quantity for ${item.title}`}
          >
            -
          </button>

          <span className="cart-item__quantity">{item.quantity}</span>

          <button
            type="button"
            onClick={handleIncrease}
            aria-label={`Increase quantity for ${item.title}`}
          >
            +
          </button>

          <button
            type="button"
            onClick={handleRemove}
            className="cart-item__remove"
            aria-label={`Remove ${item.title} from cart`}
          >
            Remove
          </button>
        </div>
      </div>

      <p className="cart-item__subtotal">${itemSubtotal}</p>
    </article>
  );
}

export default CartItem;