import { Link, useNavigate } from "react-router-dom";
import { formatInr } from "../lib.js";
import { useCart } from "../CartContext.jsx";
import UpleArt from "./UpleArt.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <article className="card">
      <Link className="card-visual" to={`/product/${product.id}`} aria-label={product.name}>
        <span className="badge">{product.badge}</span>
        <UpleArt size={108} />
      </Link>
      <div className="card-body">
        <div className="hindi">{product.hindi}</div>
        <h3>{product.name}</h3>
        <div>{product.pack}</div>
        <div className="price-row">
          <span className="price">{formatInr(product.price)}</span>
          <span className="mrp">{formatInr(product.mrp)}</span>
        </div>
        <div className="card-actions">
          <Link className="ghost" to={`/product/${product.id}`}>
            View
          </Link>
          <button
            className="primary"
            onClick={() => {
              addToCart(product);
              navigate("/cart");
            }}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
