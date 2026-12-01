import { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  function handleDecrement() {
    setQuantity((currentQty) => {
      const safeQty = Number(currentQty);
      if (!Number.isFinite(safeQty) || safeQty <= 1) {
        return 1;
      }
      return safeQty - 1;
    });
  }

  function handleIncrement() {
    setQuantity((currentQty) => {
      const safeQty = Number(currentQty);
      if (!Number.isFinite(safeQty) || safeQty < 1) {
        return 1;
      }
      return safeQty + 1;
    });
  }

  function handleInputChange(event) {
    const rawValue = event.target.value;

    // Allow clearing the box while typing without forcing "1" mid-keystroke
    if (rawValue === "") {
      setQuantity("");
      return;
    }

    const parsedValue = Number(rawValue);
    if (!Number.isFinite(parsedValue)) {
      return;
    }

    setQuantity(Math.floor(parsedValue));
  }

  function handleInputBlur() {
    const cleanQty = Number(quantity);
    if (!Number.isFinite(cleanQty) || cleanQty < 1) {
      setQuantity(1);
    }
  }

  function handleAddClick() {
    const cleanQty = Number(quantity);
    const validQty = Number.isFinite(cleanQty) && cleanQty >= 1 ? cleanQty : 1;

    onAddToCart(product, validQty);
    setQuantity(1);
  }

  const formattedPrice = Number(product.price).toFixed(2);

  return (
    <article className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-card__image"
      />

      <div className="product-card__body">
        <h2 className="product-card__title">{product.title}</h2>
        <p className="product-card__price">${formattedPrice}</p>

        <div className="quantity-controls">
          <button
            type="button"
            onClick={handleDecrement}
            aria-label={`Decrease quantity for ${product.title}`}
          >
            -
          </button>

          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            aria-label={`Quantity for ${product.title}`}
          />

          <button
            type="button"
            onClick={handleIncrement}
            aria-label={`Increase quantity for ${product.title}`}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="add-to-cart-btn"
          onClick={handleAddClick}
        >
          Add To Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;