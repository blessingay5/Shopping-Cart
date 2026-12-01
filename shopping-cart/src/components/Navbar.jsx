import { NavLink } from "react-router-dom";

function Navbar({ cartCount = 0 }) {
  function getNavClass({ isActive }) {
    if (isActive) {
      return "nav-link nav-link--active";
    }
    return "nav-link";
  }

  return (
    <header className="navbar">
      <NavLink to="/" className="brand-logo">
        Storefront
      </NavLink>

      <nav aria-label="Primary Navigation" className="nav-links">
        <NavLink to="/" end className={getNavClass}>
          Home
        </NavLink>
        <NavLink to="/shop" className={getNavClass}>
          Shop
        </NavLink>
        <NavLink to="/cart" className={getNavClass}>
          Cart
          <span className="cart-badge" aria-label={`Items in cart: ${cartCount}`}>
            {cartCount}
          </span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;