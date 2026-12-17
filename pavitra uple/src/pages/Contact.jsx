import { useState } from "react";
import { WHATSAPP } from "../lib.js";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="section contact-page">
      <div className="section-head">
        <div>
          <div className="kicker">Page 4 · Contact</div>
          <h2>Talk to us before you order.</h2>
          <p className="lead">
            Bulk for a mandir, a wedding hamper, or a weekly kitchen pack — write here or message
            on WhatsApp.
          </p>
        </div>
      </div>

      <div className="story">
        <div>
          {sent ? (
            <div className="success">
              <h3>Message received.</h3>
              <p>We will call {form.phone} soon. You can also ping us on WhatsApp.</p>
            </div>
          ) : (
            <form className="form" onSubmit={submit}>
              <label>
                Your name
                <input
                  required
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
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
              <label>
                Message
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
              <button className="primary" type="submit">
                Send message
              </button>
            </form>
          )}
        </div>
        <div>
          <h3>Visit &amp; call</h3>
          <p>Pavitra Uple · courtyard drying yard</p>
          <p>Village road, near the gaushala</p>
          <p>Open 8am – 7pm, all days except amavasya packing pause</p>
          <p>
            WhatsApp:{" "}
            <a className="inline-link" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
              +{WHATSAPP}
            </a>
          </p>
          <h3>Wholesale</h3>
          <p>
            Mandirs and kirana shops: ask for the 250-piece Festival Mega rate. We dispatch twice a
            week.
          </p>
        </div>
      </div>
    </section>
  );
}
