import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="home-page">
      <div className="hero">
        <p className="hero__eyebrow">Curated Online Catalog</p>
        <h1 className="hero__title">Everyday Essentials, Ready When You Are</h1>
        <p className="hero__subtitle">
          Explore our latest collection, pick your exact quantities, and keep
          track of your bag as you browse.
        </p>
        <div className="hero__actions">
          <Link to="/shop" className="btn btn--primary">
            Start Shopping
          </Link>
          <Link to="/cart" className="btn btn--secondary">
            View Cart
          </Link>
        </div>
      </div>

      <div className="highlights">
        <article className="highlight-card">
          <h2>1. Browse the Catalog</h2>
          <p>Filter through live product items with clear pricing and photos.</p>
        </article>

        <article className="highlight-card">
          <h2>2. Choose Quantities</h2>
          <p>Use the + and - controls or type a custom number on any item.</p>
        </article>

        <article className="highlight-card">
          <h2>3. Review Your Cart</h2>
          <p>Adjust item counts, remove items, and see live subtotals anytime.</p>
        </article>
      </div>
    </section>
  );
}

export default HomePage;