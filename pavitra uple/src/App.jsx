import { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { products } from "./data/products.js";
import heroBg from "./assets/hero-uple.jpg";

const CART_KEY = "pavitra-uple-cart";
const WHATSAPP = "918875690630";

function formatInr(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function BrandLogo({ idPrefix = "nav" }) {
  return (
    <span className="brand-logo" aria-hidden="true">
      <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
        <defs>
          <linearGradient id={`${idPrefix}Ring`} x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f6c445" />
            <stop offset="100%" stopColor="#c45c26" />
          </linearGradient>
          <linearGradient id={`${idPrefix}Flame`} x1="22" y1="9" x2="22" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffe58f" />
            <stop offset="55%" stopColor="#f4b223" />
            <stop offset="100%" stopColor="#d95f18" />
          </linearGradient>
        </defs>
        <circle className="logo-bg" cx="22" cy="22" r="20" />
        <circle cx="22" cy="22" r="19" stroke={`url(#${idPrefix}Ring)`} strokeWidth="1.6" />
        <circle cx="22" cy="22" r="15.5" stroke={`url(#${idPrefix}Ring)`} strokeOpacity="0.35" strokeWidth="0.8" />
        <path
          d="M22 9.5C22 9.5 28.5 16.2 28.5 21.6C28.5 25.3 25.6 28.2 22 28.2C18.4 28.2 15.5 25.3 15.5 21.6C15.5 16.2 22 9.5 22 9.5Z"
          fill={`url(#${idPrefix}Flame)`}
        />
        <path
          d="M22 15.5C22 15.5 25.2 19.2 25.2 22.1C25.2 24.1 23.8 25.7 22 25.7C20.2 25.7 18.8 24.1 18.8 22.1C18.8 19.2 22 15.5 22 15.5Z"
          fill="#fff7db"
          fillOpacity="0.92"
        />
        <path
          d="M12.5 28.5C15.2 31.3 18.6 32.6 22 32.6C25.4 32.6 28.8 31.3 31.5 28.5"
          stroke={`url(#${idPrefix}Ring)`}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path d="M13 26.5C15.8 26.2 18.2 27.6 19.4 29.8C16.6 30.1 14.2 28.8 13 26.5Z" fill="#6ea343" />
        <path d="M31 26.5C28.2 26.2 25.8 27.6 24.6 29.8C27.4 30.1 29.8 28.8 31 26.5Z" fill="#6ea343" />
      </svg>
    </span>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [canGoBack, setCanGoBack] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState(loadCart);
  const [order, setOrder] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    contact: "",
    message: "",
  });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
    address: "",
    pay: "cod",
    note: "",
  });

  const isHome = location.pathname === "/";
  const isShop = location.pathname === "/shop";
  const isStory = location.pathname === "/our-gobar" || location.pathname === "/story";
  const isAbout = location.pathname === "/about";
  const isContact = location.pathname === "/contact";

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-reveal]:not(.is-in)"));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    const frame = requestAnimationFrame(() => {
      targets.forEach((el) => observer.observe(el));
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [location.pathname, cart.length]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 49;
  const total = subtotal + shipping;

  const featured = useMemo(() => products, []);

  function addToCart(product, amount = 1) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + amount } : item
        );
      }
      return [...prev, { id: product.id, name: product.name, hindi: product.hindi, price: product.price, qty: amount }];
    });
  }

  function updateQty(id, next) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: next } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function goTo(path) {
    setMenuOpen(false);
    if (path !== location.pathname) setCanGoBack(true);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack(fallback = "/") {
    setMenuOpen(false);
    if (canGoBack) {
      navigate(-1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      goTo(fallback);
    }
  }

  function openProduct(id) {
    setCanGoBack(true);
    setQty(1);
    navigate(`/product/${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function placeOrder(event) {
    event.preventDefault();
    const placed = {
      id: "PU" + Date.now().toString().slice(-8),
      items: cart,
      total,
      ...form,
    };
    setOrder(placed);
    setCart([]);
  }

  function whatsappText() {
    const lines = cart
      .map((item) => `• ${item.name} x ${item.qty} = ${formatInr(item.price * item.qty)}`)
      .join("\n");
    const text = `Namaste, I want to order Pavitra Uple:\n${lines}\nTotal: ${formatInr(total)}`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }

  return (
    <div>
      <header className={`topbar ${isHome && !scrolled ? "topbar-over" : ""}`}>
        <div className="shell topbar-inner">
          <button className="brand" onClick={() => goTo("/")}>
            <BrandLogo idPrefix="nav" />
            <span>
              <span className="brand-hi">पवित्र उपले</span>
              <span className="brand-en">Pavitra Uple</span>
            </span>
          </button>
          <nav className="nav">
            <button
              className={isHome ? "active" : ""}
              onClick={() => goTo("/")}
            >
              Home
            </button>
            <button
              className={isShop ? "active" : ""}
              onClick={() => goTo("/shop")}
            >
              Shop
            </button>
            <button
              className={isStory ? "active" : ""}
              onClick={() => goTo("/our-gobar")}
            >
              Our gobar
            </button>
            <button
              className={isAbout ? "active" : ""}
              onClick={() => goTo("/about")}
            >
              About Us
            </button>
            <button
              className={isContact ? "active" : ""}
              onClick={() => goTo("/contact")}
            >
              Contact Us
            </button>
            <button
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
            <button
              className="cart-btn"
              onClick={() => goTo("/cart")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Cart</span>
              {count > 0 && (
                <span key={count} className="cart-count">
                  {count}
                </span>
              )}
            </button>
          </nav>
        </div>
        {menuOpen && (
          <div className="mobile-nav shell">
            <button className={isHome ? "active" : ""} onClick={() => goTo("/")}>
              Home
            </button>
            <button className={isShop ? "active" : ""} onClick={() => goTo("/shop")}>
              Shop
            </button>
            <button className={isStory ? "active" : ""} onClick={() => goTo("/our-gobar")}>
              Our gobar
            </button>
            <button className={isAbout ? "active" : ""} onClick={() => goTo("/about")}>
              About Us
            </button>
            <button className={isContact ? "active" : ""} onClick={() => goTo("/contact")}>
              Contact Us
            </button>
          </div>
        )}
      </header>

      <main>
        <div key={location.pathname} className="route-enter">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section className="hero-banner" style={{ backgroundImage: `url(${heroBg})` }}>
                  <div className="hero-overlay" />
                  <div className="shell hero-banner-inner">
                    <div className="hero-content">
                      <div className="hero-kicker">
                        <span className="hero-kicker-line" />
                        <span>Premium gobar ke uple</span>
                        <span className="hero-kicker-line" />
                      </div>
                      <h1>
                        Sun-dried cakes
                        <br />
                        for a <em>pavitra</em> fire.
                      </h1>
                      <p className="lead">
                        Hand-shaped from desi cow dung, dried under open sky, packed for puja, havan,
                        and the village chulha. Chemical-free. Slow burn. The smell of home.
                      </p>
                      <div className="hero-actions">
                        <button className="primary hero-btn-primary" onClick={() => goTo("/shop")}>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                          </svg>
                          <span>Shop Packs →</span>
                        </button>
                        <button className="ghost hero-btn-ghost" onClick={() => goTo("/our-gobar")}>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="12" r="10" />
                            <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
                          </svg>
                          <span>How We Make Them</span>
                        </button>
                      </div>
                      <div className="stats hero-stats">
                        <div className="stat">
                          <span className="stat-icon" aria-hidden="true">
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect x="3" y="4" width="18" height="18" rx="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                          </span>
                          <div>
                            <b>7 days</b>
                            <span>sun drying</span>
                          </div>
                        </div>
                        <div className="stat">
                          <span className="stat-icon" aria-hidden="true">
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M6 3h12" />
                              <path d="M6 8h12" />
                              <path d="m6 13 8.5 8" />
                              <path d="M6 13h3" />
                              <path d="M9 13c6.667 0 6.667-10 0-10" />
                            </svg>
                          </span>
                          <div>
                            <b>₹0</b>
                            <span>ship on ₹499+</span>
                          </div>
                        </div>
                        <div className="stat">
                          <span className="stat-icon" aria-hidden="true">
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                              <path d="m9 12 2 2 4-4" />
                            </svg>
                          </span>
                          <div>
                            <b>COD</b>
                            <span>&amp; UPI on delivery</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="shell">
                  <section className="section pack-section">
                    <div className="section-head pack-head" data-reveal>
                      <div>
                        <div className="kicker">Curated packs</div>
                        <h2>Choose your pack</h2>
                        <p className="section-sub">
                          Hand-packed in breathable jute · Free shipping on orders ₹499+
                        </p>
                      </div>
                      <button className="ghost view-all-btn" onClick={() => goTo("/shop")}>
                        <span>View all</span>
                        <span className="arrow" aria-hidden="true">→</span>
                      </button>
                    </div>
                    <div className="grid">
                      {featured.slice(0, 3).map((product, index) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={index}
                          cartQty={cart.find((c) => c.id === product.id)?.qty || 0}
                          onOpen={openProduct}
                          onAdd={() => addToCart(product, 1)}
                          onUpdateQty={(next) => updateQty(product.id, next)}
                        />
                      ))}
                    </div>
                  </section>

                  <section className="section">
                    <div className="section-head" data-reveal>
                      <div>
                        <div className="kicker">Why Pavitra Uple</div>
                        <h2>Pure from the courtyard</h2>
                      </div>
                      <button className="ghost view-all-btn" onClick={() => goTo("/our-gobar")}>
                        <span>Our process</span>
                        <span className="arrow" aria-hidden="true">→</span>
                      </button>
                    </div>
                    <div className="trust-grid">
                      <article className="trust-card" data-reveal style={{ "--stagger": 0 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        </div>
                        <h3>100% Desi Gobar</h3>
                        <p>Sourced directly from desi cows. No coal dust, sawdust, or chemical binders.</p>
                      </article>
                      <article className="trust-card" data-reveal style={{ "--stagger": 1 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                            <path d="m6.34 17.66-1.41 1.41" />
                            <path d="m19.07 4.93-1.41 1.41" />
                          </svg>
                        </div>
                        <h3>7-Day Sun Dried</h3>
                        <p>Naturally dried under open sky for a clean, slow, low-smoke ritual burn.</p>
                      </article>
                      <article className="trust-card" data-reveal style={{ "--stagger": 2 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                            <line x1="12" y1="22.08" x2="12" y2="12" />
                          </svg>
                        </div>
                        <h3>Break-Safe Packing</h3>
                        <p>Packed in breathable jute sacks with cushioning so cakes arrive whole.</p>
                      </article>
                      <article className="trust-card" data-reveal style={{ "--stagger": 3 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="1" y="3" width="15" height="13" rx="2" />
                            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                            <circle cx="5.5" cy="18.5" r="2.5" />
                            <circle cx="18.5" cy="18.5" r="2.5" />
                          </svg>
                        </div>
                        <h3>Pan-India COD</h3>
                        <p>Free shipping on ₹499+ orders with Cash or UPI on delivery across India.</p>
                      </article>
                    </div>
                  </section>

                  <section className="section">
                    <div className="home-about" data-reveal>
                      <div className="home-about-media">
                        <img src={products[1].image} alt="Traditional hand-pressed desi cow uple" />
                      </div>
                      <div className="home-about-body">
                        <div className="kicker">About Pavitra Uple</div>
                        <h2>Rooted in tradition, dried under open sky.</h2>
                        <p className="lead">
                          Every batch starts with fresh desi cow dung from trusted local gaushalas,
                          blended with natural straw and shaped by hand — keeping the warmth of old
                          courtyard kitchens and sacred havans alive.
                        </p>
                        <div className="about-mini-stats">
                          <div>
                            <b>100%</b>
                            <span>Desi Cow Dung</span>
                          </div>
                          <div>
                            <b>7 Days</b>
                            <span>Open Sun Drying</span>
                          </div>
                          <div>
                            <b>Zero</b>
                            <span>Chemical Fillers</span>
                          </div>
                        </div>
                        <div className="hero-actions story-actions">
                          <button className="primary story-btn-primary" onClick={() => goTo("/about")}>
                            Read About Us →
                          </button>
                          <button className="ghost story-btn-ghost" onClick={() => goTo("/our-gobar")}>
                            See Making Process
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="section">
                    <div className="section-head" data-reveal>
                      <div>
                        <div className="kicker">Customer reviews</div>
                        <h2>Loved by homes &amp; mandirs</h2>
                      </div>
                    </div>
                    <div className="review-grid">
                      <article className="review-card" data-reveal style={{ "--stagger": 0 }}>
                        <div className="review-top">
                          <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                          <span className="verified-pill">✓ Verified</span>
                        </div>
                        <p>
                          “Lit cleanly with a spoon of ghee for our Navratri havan. Very low smoke
                          and every single cake arrived whole inside the jute sack.”
                        </p>
                        <div className="review-author">
                          <span className="review-avatar" aria-hidden="true">MS</span>
                          <div>
                            <strong>Meenakshi Sharma</strong>
                            <span>Jaipur · Havan Special</span>
                          </div>
                        </div>
                      </article>
                      <article className="review-card" data-reveal style={{ "--stagger": 1 }}>
                        <div className="review-top">
                          <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                          <span className="verified-pill">✓ Verified</span>
                        </div>
                        <p>
                          “Reminds me of my village courtyard. Dense, well-dried cakes that hold steady
                          heat for daily evening aarti and chulha cooking.”
                        </p>
                        <div className="review-author">
                          <span className="review-avatar" aria-hidden="true">RV</span>
                          <div>
                            <strong>Rajendra Verma</strong>
                            <span>Lucknow · Ghar Bundle</span>
                          </div>
                        </div>
                      </article>
                      <article className="review-card" data-reveal style={{ "--stagger": 2 }}>
                        <div className="review-top">
                          <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                          <span className="verified-pill">✓ Verified</span>
                        </div>
                        <p>
                          “Ordered the Kesar Camphor batch for Griha Pravesh. Pleasant natural aroma
                          and super neat packaging right on time.”
                        </p>
                        <div className="review-author">
                          <span className="review-avatar" aria-hidden="true">AJ</span>
                          <div>
                            <strong>Ananya Joshi</strong>
                            <span>Pune · Kesar Camphor Uple</span>
                          </div>
                        </div>
                      </article>
                    </div>
                  </section>

                  <section className="section home-cta-wrap">
                    <div className="home-contact-strip" data-reveal>
                      <div>
                        <div className="kicker">Bulk &amp; festival orders</div>
                        <h2>Need packs for a mandir, havan, or wedding?</h2>
                        <p>Reach out directly for custom quantities, temple rates, or quick delivery help.</p>
                      </div>
                      <div className="hero-actions home-cta-actions">
                        <button className="primary story-btn-primary" onClick={() => goTo("/contact")}>
                          Contact Us →
                        </button>
                        <a
                          className="ghost story-btn-ghost"
                          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Namaste, I want to enquire about Pavitra Uple.")}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          WhatsApp Us
                        </a>
                      </div>
                    </div>
                  </section>
                </div>
              </>
            }
          />

          <Route
            path="/shop"
            element={
              <div className="shell">
                <section className="section">
                  <div className="section-head" data-reveal>
                    <div>
                      <div className="kicker">Store</div>
                      <h2>Premium gobar ke uple</h2>
                    </div>
                    <button
                      className="ghost view-all-btn"
                      onClick={() => goBack("/")}
                    >
                      <span>← Back</span>
                    </button>
                  </div>
                  <div className="grid">
                    {products.map((product, index) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={index}
                        cartQty={cart.find((c) => c.id === product.id)?.qty || 0}
                        onOpen={openProduct}
                        onAdd={() => addToCart(product, 1)}
                        onUpdateQty={(next) => updateQty(product.id, next)}
                      />
                    ))}
                  </div>
                </section>
              </div>
            }
          />

          <Route
            path="/our-gobar"
            element={
              <div className="shell">
                <section className="section story-page">
                  <button
                    className="back"
                    onClick={() => goBack("/")}
                  >
                    ← Back
                  </button>
                  <div className="story" data-reveal>
                    <div className="story-content">
                      <div className="kicker">From the gaushala</div>
                      <h2>Uple the way nani made them.</h2>
                      <p className="lead">
                        We collect fresh gobar from desi cows, mix it with a little straw for strength,
                        press each cake by hand, and leave it on the courtyard till it turns a warm
                        ochre. No coal dust. No sawdust filler. No perfume chemicals — unless you
                        choose the kesar-camphor batch.
                      </p>
                      <div className="pills">
                        <span>Desi cow gobar</span>
                        <span>7-day sun dried</span>
                        <span>Low smoke burn</span>
                        <span>Breathable jute sack</span>
                        <span>Pan-India COD</span>
                      </div>
                      <div className="hero-actions story-actions">
                        <button
                          className="primary story-btn-primary"
                          onClick={() => goTo("/shop")}
                        >
                          Shop Packs →
                        </button>
                        <a
                          className="ghost story-btn-ghost"
                          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Namaste, I want to know more about Pavitra Uple.")}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Ask on WhatsApp
                        </a>
                      </div>
                    </div>
                    <div className="story-media">
                      <img
                        src={products[2].image}
                        alt="Sun-dried desi cow uple packed in breathable jute"
                      />
                      <div className="story-media-caption">
                        <span>शुद्ध देशी गोबर · हाथ से बने · सूरज में सूखे</span>
                      </div>
                    </div>
                  </div>

                  <div className="story-block">
                    <div className="section-head" data-reveal>
                      <div>
                        <div className="kicker">Our process</div>
                        <h2>How every cake is made</h2>
                      </div>
                    </div>
                    <div className="process-grid">
                      <article className="process-card" data-reveal style={{ "--stagger": 0 }}>
                        <div className="process-step">01</div>
                        <h3>Morning Collect</h3>
                        <p>
                          Fresh gobar gathered every morning from free-grazing desi cows at the local
                          gaushala.
                        </p>
                      </article>
                      <article className="process-card" data-reveal style={{ "--stagger": 1 }}>
                        <div className="process-step">02</div>
                        <h3>Natural Mix</h3>
                        <p>
                          Blended only with clean dry straw for strength — zero coal dust, sawdust, or
                          chemical binders.
                        </p>
                      </article>
                      <article className="process-card" data-reveal style={{ "--stagger": 2 }}>
                        <div className="process-step">03</div>
                        <h3>Hand Shaped</h3>
                        <p>
                          Pressed by hand so each cake stays dense, holds ghee in the havan kund, and
                          resists crumbling.
                        </p>
                      </article>
                      <article className="process-card" data-reveal style={{ "--stagger": 3 }}>
                        <div className="process-step">04</div>
                        <h3>7-Day Sun Dry</h3>
                        <p>
                          Courtyard sun-dried for a full week until warm ochre, then packed in breathable
                          jute sacks.
                        </p>
                      </article>
                    </div>
                  </div>

                  <div className="story-block">
                    <div className="section-head" data-reveal>
                      <div>
                        <div className="kicker">Care &amp; usage</div>
                        <h2>How to use &amp; store</h2>
                      </div>
                    </div>
                    <div className="guide-grid">
                      <article className="guide-card" data-reveal style={{ "--stagger": 0 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                          </svg>
                        </div>
                        <h3>For Puja &amp; Havan</h3>
                        <p>
                          Arrange 3–5 cakes in the kund, pour a spoon of pure desi cow ghee, then add
                          samagri for a clean, steady ritual fire.
                        </p>
                      </article>
                      <article className="guide-card" data-reveal style={{ "--stagger": 1 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2v4" />
                            <path d="m16.2 7.8 2.9-2.9" />
                            <path d="M18 12h4" />
                            <path d="m16.2 16.2 2.9 2.9" />
                            <path d="M12 18v4" />
                            <path d="m4.9 19.1 2.9-2.9" />
                            <path d="M2 12h4" />
                            <path d="m4.9 4.9 2.9 2.9" />
                          </svg>
                        </div>
                        <h3>For Chulha Cooking</h3>
                        <p>
                          Break one cake into halves, light with dry kindling, and feed pieces gently as
                          the glowing embers settle.
                        </p>
                      </article>
                      <article className="guide-card" data-reveal style={{ "--stagger": 2 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                            <line x1="12" y1="22.08" x2="12" y2="12" />
                          </svg>
                        </div>
                        <h3>Storage &amp; Shipping</h3>
                        <p>
                          Store in a dry tin or our jute sack away from rain. Cushioned against powdering,
                          with free shipping on ₹499+ &amp; COD across India.
                        </p>
                      </article>
                    </div>
                  </div>
                </section>
              </div>
            }
          />

          <Route path="/story" element={<Navigate to="/our-gobar" replace />} />

          <Route
            path="/about"
            element={
              <div className="shell">
                <section className="section story-page">
                  <button className="back" onClick={() => goBack("/")}>
                    ← Back
                  </button>
                  <div className="story" data-reveal>
                    <div className="story-content">
                      <div className="kicker">About Us</div>
                      <h2>Pure uple crafted with care and tradition.</h2>
                      <p className="lead">
                        Pavitra Uple started with a simple goal: deliver honest, chemical-free desi
                        cow dung cakes to families, temples, and households across India. Every cake
                        is hand-pressed, dried slowly in the open sun, and packed cleanly so it
                        reaches your doorstep ready for puja, havan, or cooking.
                      </p>
                      <div className="about-mini-stats">
                        <div>
                          <b>100%</b>
                          <span>Desi Cow Gobar</span>
                        </div>
                        <div>
                          <b>7 Days</b>
                          <span>Sun Drying</span>
                        </div>
                        <div>
                          <b>₹499+</b>
                          <span>Free Shipping</span>
                        </div>
                      </div>
                      <div className="hero-actions story-actions">
                        <button className="primary story-btn-primary" onClick={() => goTo("/shop")}>
                          Shop Packs →
                        </button>
                        <button className="ghost story-btn-ghost" onClick={() => goTo("/contact")}>
                          Contact Us
                        </button>
                      </div>
                    </div>
                    <div className="story-media">
                      <img src={products[1].image} alt="About Pavitra Uple courtyard craft" />
                      <div className="story-media-caption">
                        <span>Gaushala Sourced · Hand Pressed · Sun Dried</span>
                      </div>
                    </div>
                  </div>

                  <div className="story-block">
                    <div className="section-head" data-reveal>
                      <div>
                        <div className="kicker">Our standards</div>
                        <h2>What makes our uple different</h2>
                      </div>
                    </div>
                    <div className="guide-grid">
                      <article className="guide-card" data-reveal style={{ "--stagger": 0 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        </div>
                        <h3>Ethical Sourcing</h3>
                        <p>
                          Collected every morning from free-grazing desi cows at partner gaushalas
                          with zero industrial shortcuts.
                        </p>
                      </article>
                      <article className="guide-card" data-reveal style={{ "--stagger": 1 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2" />
                            <path d="M12 20v2" />
                            <path d="m4.93 4.93 1.41 1.41" />
                            <path d="m17.66 17.66 1.41 1.41" />
                            <path d="M2 12h2" />
                            <path d="M20 12h2" />
                          </svg>
                        </div>
                        <h3>Honest Ingredients</h3>
                        <p>
                          Only pure gobar and natural dry straw — no coal dust, no sawdust filler, and
                          clear ingredient disclosure on aromatic packs.
                        </p>
                      </article>
                      <article className="guide-card" data-reveal style={{ "--stagger": 2 }}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                            <line x1="12" y1="22.08" x2="12" y2="12" />
                          </svg>
                        </div>
                        <h3>Break-Safe Jute Packing</h3>
                        <p>
                          Moisture-checked before dispatch and cushioned in breathable jute sacks so
                          cakes stay intact on arrival.
                        </p>
                      </article>
                    </div>
                  </div>
                </section>
              </div>
            }
          />

          <Route
            path="/contact"
            element={
              <div className="shell">
                <section className="section contact-page">
                  <div className="section-head cart-head" data-reveal>
                    <div>
                      <div className="kicker">Contact Us</div>
                      <h2>We&apos;re here to help</h2>
                      <p className="section-sub">
                        Questions about packs, temple bulk orders, or delivery? Reach out anytime.
                      </p>
                    </div>
                    <button className="ghost view-all-btn" onClick={() => goBack("/")}>
                      <span>← Back</span>
                    </button>
                  </div>

                  <div className="contact-layout">
                    <div className="contact-cards" data-reveal style={{ "--stagger": 0 }}>
                      <a className="contact-info-card" href={`tel:+${WHATSAPP}`}>
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                          </svg>
                        </div>
                        <div>
                          <span className="contact-label">Phone</span>
                          <strong>+91 88756 90630</strong>
                          <small>Mon – Sun · 8:00 AM to 7:00 PM</small>
                        </div>
                      </a>

                      <a
                        className="contact-info-card"
                        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Namaste, I have a query about Pavitra Uple.")}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          </svg>
                        </div>
                        <div>
                          <span className="contact-label">WhatsApp</span>
                          <strong>+91 88756 90630</strong>
                          <small>Fastest reply for orders &amp; bulk enquiries</small>
                        </div>
                      </a>

                      <a className="contact-info-card" href="mailto:namaste@pavitrauple.in">
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                          </svg>
                        </div>
                        <div>
                          <span className="contact-label">Email</span>
                          <strong>namaste@pavitrauple.in</strong>
                          <small>We reply within 24 hours</small>
                        </div>
                      </a>

                      <div className="contact-info-card">
                        <div className="guide-icon" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        </div>
                        <div>
                          <span className="contact-label">Address</span>
                          <strong>Pavitra Uple Courtyard Yard</strong>
                          <small>Village Road, Near Gaushala, Jaipur, Rajasthan — 302001</small>
                        </div>
                      </div>
                    </div>

                    <div className="checkout-card" data-reveal style={{ "--stagger": 1 }}>
                      {contactSent ? (
                        <div className="success contact-sent-box">
                          <div className="success-icon" aria-hidden="true">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                          <h3>Message received!</h3>
                          <p>
                            Thank you, <strong>{contactForm.name || "friend"}</strong>. We will get
                            back to you soon.
                          </p>
                          <button
                            type="button"
                            className="ghost view-all-btn"
                            onClick={() => {
                              setContactSent(false);
                              setContactForm({ name: "", contact: "", message: "" });
                            }}
                          >
                            Send another message
                          </button>
                        </div>
                      ) : (
                        <form
                          className="form"
                          onSubmit={(e) => {
                            e.preventDefault();
                            setContactSent(true);
                          }}
                        >
                          <h3 className="contact-form-title">Send a message</h3>
                          <label>
                            Your name
                            <input
                              required
                              placeholder="Enter your name"
                              value={contactForm.name}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, name: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            Phone or Email
                            <input
                              required
                              placeholder="Mobile number or email address"
                              value={contactForm.contact}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, contact: e.target.value })
                              }
                            />
                          </label>
                          <label>
                            Message
                            <textarea
                              required
                              rows={4}
                              placeholder="Tell us about your pack requirement or question…"
                              value={contactForm.message}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, message: e.target.value })
                              }
                            />
                          </label>
                          <button className="primary summary-checkout-btn" type="submit">
                            Send Message →
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </section>
              </div>
            }
          />

          <Route
            path="/product/:id"
            element={
              <div className="shell">
                <ProductDetailRoute
                  qty={qty}
                  setQty={setQty}
                  onBack={() => goTo("/shop")}
                  onAddToCart={(prod, amount) => {
                    addToCart(prod, amount);
                    goTo("/cart");
                  }}
                  onBuyNow={(prod, amount) => {
                    const alreadyInCart = cart.some((item) => item.id === prod.id);
                    if (!alreadyInCart) {
                      addToCart(prod, amount);
                    }
                    goTo("/checkout");
                  }}
                />
              </div>
            }
          />

          <Route
            path="/cart"
            element={
              <div className="shell">
                <section className="cart-page">
                  <div className="section-head cart-head">
                    <div>
                      <div className="kicker">Your bag</div>
                      <div className="cart-title-row">
                        <h2>Your cart</h2>
                        {count > 0 && (
                          <span className="cart-pill">
                            {count} {count === 1 ? "item" : "items"}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      className="ghost view-all-btn"
                      onClick={() => goTo("/shop")}
                    >
                      <span>← Continue shopping</span>
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="empty cart-empty">
                      <div className="empty-icon" aria-hidden="true">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                      </div>
                      <h3>Your cart is empty</h3>
                      <p>The chulha is waiting. Pick a sun-dried pack to get started.</p>
                      <button
                        className="primary cart-browse-btn"
                        onClick={() => goTo("/shop")}
                      >
                        Browse Packs →
                      </button>
                    </div>
                  ) : (
                    <div className="cart-layout">
                      <div className="cart-list">
                        {cart.map((item, idx) => {
                          const prod = products.find((p) => p.id === item.id);
                          return (
                            <div className="cart-item" key={item.id} data-reveal style={{ "--stagger": idx }}>
                              <button
                                type="button"
                                className="cart-thumb-btn"
                                onClick={() => openProduct(item.id)}
                                aria-label={`View ${item.name}`}
                              >
                                <img className="thumb thumb-img" src={prod?.image} alt={item.name} />
                              </button>
                              <div className="cart-info">
                                <button
                                  type="button"
                                  className="cart-item-title"
                                  onClick={() => openProduct(item.id)}
                                >
                                  {item.name}
                                </button>
                                <div className="hindi">{item.hindi}</div>
                                <div className="cart-unit">
                                  {formatInr(item.price)} each{prod?.pack ? ` · ${prod.pack}` : ""}
                                </div>
                              </div>
                              <div className="cart-item-right">
                                <div className="card-qty" aria-label="Cart quantity">
                                  <button
                                    type="button"
                                    onClick={() => updateQty(item.id, item.qty - 1)}
                                    aria-label="Decrease quantity"
                                  >
                                    −
                                  </button>
                                  <span>{item.qty}</span>
                                  <button
                                    type="button"
                                    onClick={() => updateQty(item.id, item.qty + 1)}
                                    aria-label="Increase quantity"
                                  >
                                    +
                                  </button>
                                </div>
                                <div className="cart-line-price">
                                  <strong>{formatInr(item.price * item.qty)}</strong>
                                  <button
                                    type="button"
                                    className="cart-remove"
                                    onClick={() => updateQty(item.id, 0)}
                                    aria-label={`Remove ${item.name}`}
                                    title="Remove item"
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <aside className="cart-summary" data-reveal style={{ "--stagger": 1 }}>
                        <h3>Order summary</h3>
                        <div className="summary-row">
                          <span>Subtotal ({count} {count === 1 ? "item" : "items"})</span>
                          <strong>{formatInr(subtotal)}</strong>
                        </div>
                        <div className="summary-row">
                          <span>Shipping</span>
                          {shipping === 0 ? (
                            <span className="summary-free">Free</span>
                          ) : (
                            <strong>{formatInr(shipping)}</strong>
                          )}
                        </div>
                        <div className="summary-total">
                          <span>Total</span>
                          <strong>{formatInr(total)}</strong>
                        </div>
                        <div className="summary-actions">
                          <button
                            className="primary summary-checkout-btn"
                            onClick={() => goTo("/checkout")}
                          >
                            Proceed to Checkout →
                          </button>
                          <a
                            className="ghost summary-wa-btn"
                            href={whatsappText()}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                            </svg>
                            <span>Order on WhatsApp</span>
                          </a>
                        </div>
                        <div className="summary-note">
                          COD &amp; UPI on delivery · Break-safe jute packing
                        </div>
                      </aside>
                    </div>
                  )}
                </section>
              </div>
            }
          />

          <Route
            path="/checkout"
            element={
              <div className="shell">
                <section className="checkout">
                  {order ? (
                    <div className="success checkout-success">
                      <div className="success-icon" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div className="kicker">Order placed</div>
                      <h2>Dhanyavaad, {order.name}.</h2>
                      <p>
                        Order <strong>{order.id}</strong> is confirmed for {formatInr(order.total)}. We
                        will call {order.phone} before dispatch. Pay{" "}
                        {order.pay === "cod" ? "cash / UPI on delivery" : "by UPI when we share the QR"}.
                      </p>
                      <button
                        className="primary summary-checkout-btn success-home-btn"
                        onClick={() => { setOrder(null); goTo("/"); }}
                      >
                        Back home →
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="section-head cart-head">
                        <div>
                          <div className="kicker">Checkout</div>
                          <h2>Delivery details</h2>
                        </div>
                        <button
                          className="ghost view-all-btn"
                          onClick={() => goBack("/cart")}
                        >
                          <span>← Back</span>
                        </button>
                      </div>

                      {cart.length === 0 ? (
                        <div className="empty cart-empty">
                          <h3>No items to checkout</h3>
                          <p>Add a pack before checkout.</p>
                          <button className="primary cart-browse-btn" onClick={() => goTo("/shop")}>
                            Shop Packs →
                          </button>
                        </div>
                      ) : (
                        <div className="checkout-layout">
                          <form className="checkout-card form" onSubmit={placeOrder} data-reveal>
                            <div className="form-grid">
                              <label>
                                Full name
                                <input
                                  required
                                  placeholder="Your full name"
                                  value={form.name}
                                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                              </label>
                              <label>
                                Mobile
                                <input
                                  required
                                  type="tel"
                                  minLength={10}
                                  placeholder="10-digit mobile number"
                                  value={form.phone}
                                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                />
                              </label>
                              <label>
                                City
                                <input
                                  required
                                  placeholder="e.g. Jaipur"
                                  value={form.city}
                                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                                />
                              </label>
                              <label>
                                PIN code
                                <input
                                  required
                                  placeholder="6-digit PIN"
                                  value={form.pincode}
                                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                                />
                              </label>
                              <label className="form-span">
                                Address
                                <textarea
                                  required
                                  rows={3}
                                  placeholder="House no., street, area…"
                                  value={form.address}
                                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                                />
                              </label>
                              <label className="form-span">
                                Payment
                                <select
                                  value={form.pay}
                                  onChange={(e) => setForm({ ...form, pay: e.target.value })}
                                >
                                  <option value="cod">Cash / UPI on delivery</option>
                                  <option value="upi">UPI after confirmation</option>
                                </select>
                              </label>
                              <label className="form-span">
                                Note for us
                                <textarea
                                  rows={2}
                                  placeholder="Festival date, gift wrap, landmark…"
                                  value={form.note}
                                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                                />
                              </label>
                            </div>
                            <button className="primary summary-checkout-btn" type="submit">
                              Place order · {formatInr(total)} →
                            </button>
                          </form>

                          <aside className="cart-summary" data-reveal style={{ "--stagger": 1 }}>
                            <h3>Order summary</h3>
                            <div className="checkout-items">
                              {cart.map((item) => {
                                const prod = products.find((p) => p.id === item.id);
                                return (
                                  <div className="checkout-mini-item" key={item.id}>
                                    <img src={prod?.image} alt={item.name} />
                                    <div>
                                      <strong>{item.name}</strong>
                                      <span>Qty {item.qty}</span>
                                    </div>
                                    <b>{formatInr(item.price * item.qty)}</b>
                                  </div>
                                );
                              })}
                            </div>
                            <div className="summary-row">
                              <span>Subtotal ({count} {count === 1 ? "item" : "items"})</span>
                              <strong>{formatInr(subtotal)}</strong>
                            </div>
                            <div className="summary-row">
                              <span>Shipping</span>
                              {shipping === 0 ? (
                                <span className="summary-free">Free</span>
                              ) : (
                                <strong>{formatInr(shipping)}</strong>
                              )}
                            </div>
                            <div className="summary-total">
                              <span>Payable total</span>
                              <strong>{formatInr(total)}</strong>
                            </div>
                            <div className="summary-note">
                              We call before dispatch · Break-safe jute packing
                            </div>
                          </aside>
                        </div>
                      )}
                    </>
                  )}
                </section>
              </div>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </div>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-grid">
            <div className="footer-brand" data-reveal style={{ "--stagger": 0 }}>
              <div className="footer-brand-head">
                <BrandLogo idPrefix="ftr" />
                <div>
                  <span className="brand-hi">पवित्र उपले</span>
                  <span className="brand-en">Pavitra Uple</span>
                </div>
              </div>
              <p>
                Hand-shaped desi cow dung cakes, sun-dried for 7 days and packed in breathable jute
                for puja, havan &amp; chulha.
              </p>
              <div className="footer-badges">
                <span>7-Day Sun Dried</span>
                <span>Zero Chemicals</span>
                <span>Pan-India COD</span>
              </div>
            </div>

            <div className="footer-col" data-reveal style={{ "--stagger": 1 }}>
              <h4>Explore</h4>
              <div className="footer-links">
                <button onClick={() => goTo("/")}>
                  Home
                </button>
                <button onClick={() => goTo("/shop")}>
                  Shop Packs
                </button>
                <button onClick={() => goTo("/our-gobar")}>
                  Our Gobar
                </button>
                <button onClick={() => goTo("/about")}>
                  About Us
                </button>
                <button onClick={() => goTo("/contact")}>
                  Contact Us
                </button>
                <button onClick={() => goTo("/cart")}>
                  Your Cart
                </button>
              </div>
            </div>

            <div className="footer-col footer-contact" data-reveal style={{ "--stagger": 2 }}>
              <h4>Order &amp; Support</h4>
              <p>Bulk mandir orders or festival hampers? Message us anytime on WhatsApp.</p>
              <a
                className="footer-wa"
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Namaste, I want to know more about Pavitra Uple.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Order on WhatsApp</span>
              </a>
              <span className="footer-note">Free shipping ₹499+ · COD &amp; UPI available</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Pavitra Uple</span>
            <span>Pure Desi Cow Gobar · Made for Ghar &amp; Mandir</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductDetailRoute({ qty, setQty, onBack, onAddToCart, onBuyNow }) {
  const { id } = useParams();
  const selected = products.find((p) => p.id === id);

  if (!selected) {
    return <Navigate to="/shop" replace />;
  }

  const savePct = Math.round(((selected.mrp - selected.price) / selected.mrp) * 100);

  return (
    <section className="product-page">
      <button className="back" onClick={onBack}>
        ← Back to shop
      </button>
      <div className="product-layout">
        <div className="product-art" data-reveal style={{ "--stagger": 0 }}>
          <span className="badge">{selected.badge}</span>
          <img className="product-art-img" src={selected.image} alt={selected.name} />
        </div>
        <div className="product-detail-info" data-reveal style={{ "--stagger": 1 }}>
          <div className="hindi">{selected.hindi}</div>
          <h2 style={{ fontSize: 48, margin: "6px 0" }}>{selected.name}</h2>
          <p className="lead">{selected.description}</p>
          <div className="product-price-row">
            <span className="price">{formatInr(selected.price)}</span>
            <span className="mrp">{formatInr(selected.mrp)}</span>
            {savePct > 0 && <span className="save-tag">{savePct}% OFF</span>}
            <span className="pack-chip">{selected.pack}</span>
          </div>
          <p className="product-meta">
            Burn: <strong>{selected.burn}</strong> · Aroma: <strong>{selected.aroma}</strong>
          </p>
          <div className="pills">
            {selected.highlights.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          <div className="qty">
            <button onClick={() => setQty((n) => Math.max(1, n - 1))}>−</button>
            <strong>{qty}</strong>
            <button onClick={() => setQty((n) => n + 1)}>+</button>
          </div>
          <div className="hero-actions">
            <button
              className="primary"
              onClick={() => onAddToCart(selected, qty)}
            >
              Add {qty} to cart
            </button>
            <button
              className="ghost"
              onClick={() => onBuyNow(selected, qty)}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index = 0, cartQty = 0, onOpen, onAdd, onUpdateQty }) {
  const inCart = cartQty > 0;
  const savings = product.mrp - product.price;
  const savePct = Math.round((savings / product.mrp) * 100);

  return (
    <article className="card" data-reveal style={{ "--stagger": index % 3 }}>
      <button className="card-visual" onClick={() => onOpen(product.id)} aria-label={product.name}>
        <span className="badge">{product.badge}</span>
        {savePct > 0 && <span className="discount-pill">{savePct}% OFF</span>}
        <img className="card-img" src={product.image} alt={product.name} loading="lazy" />
        <span className="quick-view-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>View</span>
        </span>
      </button>
      <div className="card-body">
        <div className="card-top-row">
          <span className="hindi">{product.hindi}</span>
          <span className="pack-chip">{product.pack}</span>
        </div>
        <h3>
          <button type="button" className="card-title-btn" onClick={() => onOpen(product.id)}>
            {product.name}
          </button>
        </h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-tags">
          <span>{product.burn}</span>
          <span>{product.aroma}</span>
        </div>
        <div className="price-row">
          <div className="price-group">
            <span className="price">{formatInr(product.price)}</span>
            <span className="mrp">{formatInr(product.mrp)}</span>
          </div>
          {inCart ? (
            <div className="card-qty" aria-label="Cart quantity">
              <button
                type="button"
                onClick={() => onUpdateQty(cartQty - 1)}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{cartQty}</span>
              <button
                type="button"
                onClick={() => onUpdateQty(cartQty + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          ) : (
            savings > 0 && <span className="save-tag">Save {formatInr(savings)}</span>
          )}
        </div>
        <div className="card-actions">
          <button
            className={`primary add-btn ${inCart ? "added" : ""}`}
            onClick={() => {
              if (!inCart) onAdd();
            }}
            aria-label={inCart ? "Added to cart" : "Add to cart"}
          >
            {inCart ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Added</span>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
