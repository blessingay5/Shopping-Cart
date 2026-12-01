import { useOutletContext } from "react-router-dom";
import useProducts from "../Hooks/useProducts";
import ProductCard from "../components/ProductCard";

function ShopPage() {
  const { addToCart } = useOutletContext();
  const { products, isLoading, error } = useProducts();

  if (isLoading) {
    return (
      <section className="shop-page">
        <p role="status">Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="shop-page">
        <p role="alert">Error loading catalog: {error}</p>
      </section>
    );
  }

  return (
    <section className="shop-page">
      <h1>Shop</h1>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ShopPage;