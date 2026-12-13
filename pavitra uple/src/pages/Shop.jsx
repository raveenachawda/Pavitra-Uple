import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="kicker">Page 2 · Store</div>
          <h2>Premium gobar ke uple</h2>
          <p className="lead">Six packs — daily chulha, havan, temple bulk, and gifting.</p>
        </div>
      </div>
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
