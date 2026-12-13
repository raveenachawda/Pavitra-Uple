import { Link } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="kicker">Premium gobar ke uple</div>
          <h1>
            Sun-dried cakes
            <br />
            for a <em>pavitra</em> fire.
          </h1>
          <p className="lead">
            Hand-shaped from desi cow dung, dried under open sky, packed for puja, havan, and the
            village chulha. Chemical-free. Slow burn. The smell of home.
          </p>
          <div className="hero-actions">
            <Link className="primary" to="/shop">
              Shop packs
            </Link>
            <Link className="ghost" to="/story">
              How we make them
            </Link>
          </div>
          <div className="stats">
            <div className="stat">
              <b>7 days</b>
              <span>sun drying</span>
            </div>
            <div className="stat">
              <b>₹0</b>
              <span>ship on ₹499+</span>
            </div>
            <div className="stat">
              <b>COD</b>
              <span>&amp; UPI on delivery</span>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <div className="uple-stack">
            <div className="uple one" />
            <div className="uple two" />
            <div className="uple three" />
          </div>
          <p>शुद्ध देशी गोबर · हाथ से बने · सूरज में सूखे</p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Choose your pack</h2>
          <Link className="ghost" to="/shop">
            View all
          </Link>
        </div>
        <div className="grid">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
