import { Link } from "react-router-dom";

const steps = [
  {
    title: "1. Collect",
    text: "Fresh gobar from desi cows at the gaushala, gathered every morning before the sun is high.",
  },
  {
    title: "2. Mix",
    text: "A little straw for strength. No coal dust, no sawdust filler, no perfume chemicals.",
  },
  {
    title: "3. Shape",
    text: "Each cake is pressed by hand so it holds ghee in the havan kund and does not crumble in the sack.",
  },
  {
    title: "4. Dry",
    text: "Seven days on the courtyard till the colour turns a warm ochre. Then packed in breathable jute.",
  },
];

export default function Story() {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="kicker">Page 3 · Our gobar</div>
          <h2>Uple the way nani made them.</h2>
        </div>
      </div>
      <div className="story">
        <div>
          <p className="lead">
            We collect fresh gobar from desi cows, mix it with a little straw for strength, press
            each cake by hand, and leave it on the courtyard till it turns a warm ochre.
          </p>
          <div className="pills">
            <span>Desi cow gobar</span>
            <span>Open-sun dried</span>
            <span>Low smoke burn</span>
            <span>Packed in jute</span>
            <span>Ships pan-India</span>
          </div>
          <div className="hero-actions">
            <Link className="primary" to="/shop">
              Shop the packs
            </Link>
            <Link className="ghost" to="/contact">
              Ask a question
            </Link>
          </div>
        </div>
        <div>
          <h3>How to use</h3>
          <p>For havan: 3–5 cakes, a spoon of ghee, then samagri.</p>
          <p>For chulha: break one cake, light with kindling, add as the flame settles.</p>
          <p>Store in a dry tin or the jute sack, away from rain.</p>
          <h3>Shipping</h3>
          <p>
            Packed so cakes do not powder in transit. Free delivery on orders of ₹499. Cash on
            delivery across India.
          </p>
        </div>
      </div>
      <div className="grid steps-grid">
        {steps.map((step) => (
          <article className="card" key={step.title}>
            <div className="card-body">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
