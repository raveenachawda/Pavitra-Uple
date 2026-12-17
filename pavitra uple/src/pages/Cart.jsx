import { Link } from "react-router-dom";
import { formatInr, WHATSAPP } from "../lib.js";
import { useCart } from "../CartContext.jsx";

export default function Cart() {
  const { cart, count, subtotal, shipping, total, updateQty } = useCart();

  const lines = cart
    .map((item) => `• ${item.name} x ${item.qty} = ${formatInr(item.price * item.qty)}`)
    .join("\n");
  const text = `Namaste, I want to order Pavitra Uple:\n${lines}\nTotal: ${formatInr(total)}`;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  return (
    <section className="cart-page">
      <div className="kicker">Page 5 · Cart</div>
      <h2>Your cart</h2>
      {cart.length === 0 ? (
        <div className="empty">
          <p>Cart is empty. The chulha is waiting.</p>
          <Link className="primary" to="/shop">
            Browse packs
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="thumb" />
              <div>
                <strong>{item.name}</strong>
                <div className="hindi">{item.hindi}</div>
                <div className="qty">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
              <strong>{formatInr(item.price * item.qty)}</strong>
            </div>
          ))}
          <p>
            Subtotal {formatInr(subtotal)} · Shipping {shipping === 0 ? "Free" : formatInr(shipping)} ·{" "}
            {count} item{count === 1 ? "" : "s"}
          </p>
          <h3>Total {formatInr(total)}</h3>
          <div className="hero-actions">
            <Link className="primary" to="/checkout">
              Checkout
            </Link>
            <a className="ghost" href={wa} target="_blank" rel="noreferrer">
              Order on WhatsApp
            </a>
          </div>
        </>
      )}
    </section>
  );
}
