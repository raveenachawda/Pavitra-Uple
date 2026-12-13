import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "../CartContext.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/story", label: "Our gobar" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  const { count } = useCart();

  return (
    <div>
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden />
            <span>
              <span className="brand-hi">पवित्र उपले</span>
              <span className="brand-en">Pavitra Uple</span>
            </span>
          </Link>
          <nav className="nav">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/cart" className="cart-btn">
              Cart
              {count > 0 && <span className="cart-count">{count}</span>}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="shell">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <div>
            <strong>पवित्र उपले</strong>
            <div>Premium gobar ke uple · made for your ghar and mandir.</div>
          </div>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/story">Our gobar</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/cart">Cart</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
