import React, { useState } from "react";
import "./Contact.css";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Applications" },
  { href: "/industries", label: "Industries" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact Us", active: true },
];

const GET_IN_TOUCH_ROWS = [
  {
    icon: "◉",
    title: "Manufacturing Facility",
    lines: ["Plot 106/1, Vapi–Silvassa Road,", "GIDC Vapi, Gujarat 396195, India"],
    link: { href: "https://maps.app.goo.gl/yraKe1Ptz9kdBVEZ6", label: "Get directions →" },
  },
  {
    icon: "◉",
    title: "Marketing Office, Mumbai",
    lines: [
      "Extn 1.2, Sidhpura Co-Operative Industrial Estate,",
      "Gaiwadi, S.V. Road, Goregaon (W), Mumbai 400 104",
    ],
  },
  {
    icon: "☎",
    title: "Phone",
    links: [
      { href: "tel:+912602432021", label: "Factory: +91 260 2432021" },
      { href: "tel:+912249678234", label: "Mumbai: +91 22 4967 8234" },
      { href: "https://wa.me/919898701010", label: "WhatsApp: +91 98987 01010" },
    ],
  },
  {
    icon: "✉",
    title: "Email",
    links: [
      { href: "mailto:info@toyotachemicals.co.in", label: "info@toyotachemicals.co.in" },
      { href: "mailto:mumbai@toyotachemicals.co.in", label: "mumbai@toyotachemicals.co.in" },
    ],
  },
  {
    icon: "◷",
    title: "Business Hours",
    lines: ["Monday – Saturday", "9:00 AM – 6:00 PM (IST)"],
  },
];

const STATS = [
  { label: "50+ Years", sub: "of resin manufacturing, since 1972" },
  { label: "ISO 9001 & 14001", sub: "certified quality & environment" },
  { label: "Own Plant, GIDC Vapi", sub: "direct from the manufacturer" },
  { label: "Expert Technical Support", sub: "engineers answer engineers" },
];

const ROUTE_CARDS = [
  {
    title: "Plant or end user",
    body:
      "Send the grade (or your current resin's specification), the quantity and your location. You get the matching Toyota grade, its TDS and an ion exchange resin quote — no sample cycle needed unless you want one.",
    link: { href: "#enquiry-form", label: "Send an enquiry →" },
  },
  {
    title: "OEM, dealer or DM plant fabricator",
    body:
      "We supply through our partners, never around them. Your end customer stays yours: no direct approach, no quoting behind you, and technical backing in front of your client.",
    link: { href: "/oem-dealer-partners", label: "Read the partner commitment →" },
  },
  {
    title: "Technical support",
    body:
      "Bead size, total exchange capacity, sieve analysis, regeneration, channelling, capacity loss after regeneration — talk to the people who formulate the resin.",
    link: { href: "https://wa.me/919898701010", label: "WhatsApp the technical team →" },
  },
];

const CHECKLIST = [
  {
    strong: "The grade you need, or the one you run today.",
    rest: " Resin type, matrix, ionic form — whatever is on your current data sheet.",
  },
  {
    strong: "The application.",
    rest: " DM plant, softener, mixed bed, boiler feed, ETP or dealkalisation.",
  },
  {
    strong: "Quantity in litres and the vessel volume.",
    rest: " Minimum order quantity is 25 litres; 25–3,000 litres is everyday supply.",
  },
  {
    strong: "Feed water analysis, if you have one.",
    rest: " Hardness, TDS, silica, conductivity — it lets us confirm the grade rather than guess it.",
  },
  {
    strong: "Delivery location, or whether you will collect from Vapi.",
    rest: "",
  },
];

const FAQS = [
  {
    q: "How quickly will I get a reply and a quotation?",
    a: "Most enquiries received during business hours (Monday to Saturday, 9:00 AM – 6:00 PM IST) are answered the same working day: your ion exchange resin quote arrives with the technical data sheet attached, so your engineer can check the resin before you commit. If the plant is down, call or WhatsApp rather than email.",
    open: true,
  },
  {
    q: "What is the minimum order quantity?",
    a: "25 litres. Local supply typically runs from 25 to 3,000 litres, and small orders are ordinary business for us — not an exception we tolerate.",
  },
  {
    q: "Can I get the technical data sheet before ordering?",
    a: "Yes, and you should. Ask for the TDS of the grade you are evaluating: it states bead size, total exchange capacity, sieve analysis, matrix, functional group, ionic form, moisture retention and operating limits — everything needed to confirm the grade matches what your plant runs today.",
  },
  {
    q: "Do you deliver, or can I collect from the Vapi factory?",
    a: "Both. Stock grades can be collected from GIDC Vapi the same day, or dispatched to your plant — within days across Vapi, Valsad, Surat, Daman, Silvassa and the wider Gujarat belt, and to customers across India.",
  },
  {
    q: "I am an OEM or dealer — will you approach my customer directly?",
    a: "No. We supply through our partners, never around them: no direct approach to your end customer, no quoting behind you, and technical support in front of your client when you need it. That commitment is written down on our partner page.",
  },
];

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    city: "",
    who: "",
    application: "",
    qty: "",
    grade: "",
    message: "",
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this up to your submission endpoint.
    console.log("Contact form submitted:", formData);
  };

  return (
    <div className="contact-page">
      <a className="skip" href="#main">Skip to content</a>

      {/* <header>
        <div className="wrap bar">
          <a className="logo" href="/">
            <img
              src="images/toyota-chemical-industries-logo.png"
              alt="Toyota Chemical Industries — ion exchange resin manufacturer in Vapi"
            />
          </a>
          <nav aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a key={link.href} className={link.active ? "active" : undefined} href={link.href}>
                {link.label}
              </a>
            ))}
            <a className="btn btn-green" href="#enquiry-form">Get In Touch</a>
          </nav>
          <button className="burger" aria-label="Open menu">☰</button>
        </div>
      </header> */}

      <main id="main">
        {/* HERO */}
        <section className="hero" id="hero">
          <div
            className="hero-img3"
            role="img"
            aria-label="Ion exchange resin vessels in an industrial water treatment plant"
          />
          <div className="hero-fade" />
          <div className="wrap hero-inner">
            {/* <p className="crumb"><a href="/">Home</a> › Contact Us</p> */}
            <div className="hero-copy">
              <p className="eyebrow">Contact Us</p>
              <h1>
                Let&apos;s Build a
                <span className="accent">Cleaner Tomorrow, Together.</span>
              </h1>
              <h2 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--navy)", marginTop: 14 }}>
                Get an ion exchange resin quote direct from the manufacturer in Vapi
              </h2>
              <p className="lede">
                Send us the resin grade you run, the quantity and your location. We confirm the
                matching Toyota grade, attach the technical data sheet and quote — usually the
                same working day. Talk directly to the people who make the resin at GIDC Vapi.
              </p>
              <div className="hero-cta">
                <a className="btn btn-navy" href="tel:+912602432021">Call the Factory</a>
                <a className="btn btn-green" href="https://wa.me/919898701010">WhatsApp Us</a>
                <a className="btn btn-ghost" href="mailto:info@toyotachemicals.co.in">Email Us</a>
              </div>
            </div>
          </div>
        </section>

        {/* FORM + GET IN TOUCH */}
        <div className="wrap contact-grid" id="enquiry-form">
          <section className="form-card" style={{ padding: 34 }}>
            <h2>Send Us a Message</h2>
            <p className="note">
              Fill in the form and our technical team will get back to you shortly. The more you
              tell us, the faster your ion exchange resin quote arrives — with the data sheet
              attached.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="fgrid">
                <div className="f">
                  <label htmlFor="name">Your Name *</label>
                  <input id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="f">
                  <label htmlFor="company">Company Name *</label>
                  <input id="company" name="company" value={formData.company} onChange={handleChange} required />
                </div>
              </div>
              <div className="fgrid">
                <div className="f">
                  <label htmlFor="email">Email Address *</label>
                  <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="f">
                  <label htmlFor="phone">Phone / WhatsApp *</label>
                  <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
                </div>
              </div>
              <div className="fgrid">
                <div className="f">
                  <label htmlFor="city">City / Location *</label>
                  <input
                    id="city"
                    name="city"
                    placeholder="e.g. Vapi, Surat, Silvassa"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="f">
                  <label htmlFor="who">I am a *</label>
                  <select id="who" name="who" value={formData.who} onChange={handleChange} required>
                    <option value="">Select…</option>
                    <option>Plant / End user</option>
                    <option>OEM, dealer or DM plant fabricator</option>
                    <option>EPC / consultant</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="fgrid">
                <div className="f">
                  <label htmlFor="application">Application</label>
                  <select id="application" name="application" value={formData.application} onChange={handleChange}>
                    <option value="">Select…</option>
                    <option>DM plant / demineralisation</option>
                    <option>Water softener</option>
                    <option>Mixed bed / condensate polishing</option>
                    <option>Boiler feed water</option>
                    <option>ETP / wastewater</option>
                    <option>Dealkalisation</option>
                    <option>Other / not sure</option>
                  </select>
                </div>
                <div className="f">
                  <label htmlFor="qty">Quantity (litres)</label>
                  <input id="qty" name="qty" placeholder="e.g. 500" value={formData.qty} onChange={handleChange} />
                  <p className="hint">Minimum order quantity: 25 litres.</p>
                </div>
              </div>
              <div className="f">
                <label htmlFor="grade">Resin grade required, or the grade you currently use</label>
                <input
                  id="grade"
                  name="grade"
                  placeholder="e.g. strong acid cation for DM plant"
                  value={formData.grade}
                  onChange={handleChange}
                />
              </div>
              <div className="f">
                <label htmlFor="message">Your message — or paste your water analysis</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Feed water analysis, vessel volume, operating conditions, or simply what has gone wrong."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>
              <div className="f">
                <label htmlFor="file">Attach a data sheet or water analysis (optional)</label>
                <input id="file" name="file" type="file" />
              </div>

              <div className="check">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="consent" style={{ fontWeight: 400, margin: 0 }}>
                  I agree to be contacted by Toyota Chemical Industries about this enquiry.
                </label>
              </div>

              <button className="btn btn-navy" type="submit">Send Message →</button>
              <p className="after">
                <b>What happens next:</b> a technical person reads it — not a bot. You get the
                matching grade, its technical data sheet with bead size, total exchange capacity
                and sieve analysis, and a quotation. Usually the same working day.
              </p>
            </form>
          </section>

          <section className="gt">
            <h2>Get In Touch</h2>
            <div className="hr" />

            {GET_IN_TOUCH_ROWS.map((row) => (
              <div className="row" key={row.title}>
                <div className="gico">{row.icon}</div>
                <div>
                  <b>{row.title}</b>
                  {row.lines &&
                    row.lines.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < row.lines.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  {row.link && <a href={row.link.href}>{row.link.label}</a>}
                  {row.links &&
                    row.links.map((l) => (
                      <a key={l.href} href={l.href}>{l.label}</a>
                    ))}
                </div>
              </div>
            ))}

            <p className="urgent">
              <b>Need resin today?</b> Stock grades can be collected directly from the Vapi
              factory, or dispatched across Gujarat within days. Call or WhatsApp rather than
              emailing if the plant is down.
            </p>
          </section>
        </div>

        {/* TRUST STRIP */}
        <section className="tint" style={{ padding: "40px 0" }}>
          <div className="wrap">
            <div className="stats">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="ico">◆</div>
                  <b>{s.label}</b>
                  <span>{s.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROUTING */}
        <section id="routes">
          <div className="wrap">
            <p className="sec-eyebrow">Fastest Route</p>
            <h2>Which way through is quickest for you?</h2>
            <div className="cards3">
              {ROUTE_CARDS.map((card) => (
                <div className="card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <a className="link" href={card.link.href}>{card.link.label}</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHECKLIST */}
        <section className="tint" id="what-to-send">
          <div className="wrap">
            <p className="sec-eyebrow">Quote In One Reply</p>
            <h2>What to send so your ion exchange resin quote comes back in one reply</h2>
            <ul className="checklist">
              {CHECKLIST.map((item) => (
                <li key={item.strong}>
                  <b>{item.strong}</b>
                  {item.rest}
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 16 }}>
              Not sure what you have? Send whatever you can and we will tell you what is missing.{" "}
              <a href="/resources/tds-downloads">Or download a technical data sheet first →</a>
            </p>
          </div>
        </section>

        {/* LOCATIONS + MAP */}
        <section id="locations">
          <div className="wrap">
            <p className="sec-eyebrow">We Are Here</p>
            <h2>Our locations</h2>

            <div className="loc">
              <div className="locbox">
                <h3>Manufacturing Facility — GIDC Vapi, Gujarat</h3>
                <p>
                  Toyota Chemical Industries Pvt. Ltd.<br />
                  Plot 106/1, Vapi–Silvassa Road<br />
                  GIDC Vapi – 396195, Gujarat, India
                </p>
                <p>
                  <a href="tel:+912602432021">+91 260 2432021</a> ·{" "}
                  <a href="mailto:info@toyotachemicals.co.in">info@toyotachemicals.co.in</a>
                </p>
                <p>
                  Cation, anion, mixed bed and softener resins are polymerised, tested and
                  dispatched from this plant. Buyers and OEM partners are welcome to visit.
                </p>
                <a className="link" href="https://maps.app.goo.gl/yraKe1Ptz9kdBVEZ6">
                  View on Google Maps →
                </a>
              </div>
              <div className="locbox">
                <h3>Marketing Office — Mumbai</h3>
                <p>
                  Extn 1.2, Sidhpura Co-Operative Industrial Estate<br />
                  Gaiwadi, S.V. Road, Goregaon (W)<br />
                  Mumbai – 400 104, Maharashtra, India
                </p>
                <p>
                  <a href="tel:+912249678234">+91 22 4967 8234</a> ·{" "}
                  <a href="mailto:mumbai@toyotachemicals.co.in">mumbai@toyotachemicals.co.in</a>
                </p>
                <p>
                  Commercial enquiries, documentation and coordination for customers outside the
                  Gujarat belt.
                </p>
              </div>
            </div>

            <div className="map">
              <div className="side">
                <h3>Find the factory</h3>
                <p style={{ marginTop: 8 }}>
                  Our manufacturing facility sits on the Vapi–Silvassa road inside GIDC Vapi —
                  minutes from Silvassa, a short run from Daman, Valsad and Surat, and well within
                  reach of the wider Gujarat industrial belt.
                </p>
                <a className="btn btn-ghost" style={{ marginTop: 16 }} href="https://maps.app.goo.gl/yraKe1Ptz9kdBVEZ6">
                  View on Google Maps →
                </a>
              </div>
              <iframe
                title="Toyota Chemical Industries factory location, GIDC Vapi"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=20.3594162,72.9252245&z=14&output=embed"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq tint" id="faq">
          <div className="wrap">
            <p className="sec-eyebrow">FAQ</p>
            <h2>Before you send an enquiry</h2>

            {FAQS.map((item) => (
              <details key={item.q} open={item.open || undefined}>
                <summary><h3>{item.q}</h3></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

       {/* <footer>
        <div className="wrap f-grid">
          <div>
            <img src="images/toyota-chemical-industries-logo-white.png" alt="Toyota Chemical Industries logo" />
            <p>
              A leading ion exchange resin manufacturer in India since 1972, delivering
              world-class cation, anion and mixed bed resins for water treatment and industrial
              applications — made at our own plant in GIDC Vapi, Gujarat.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/products">Products</a>
            <a href="/industries">Industries</a>
            <a href="/resources">Resources</a>
            <a href="/blog">Knowledge Hub</a>
            <a href="/contact">Contact Us</a>
          </div>
          <div>
            <h4>Products</h4>
            <a href="/products/cation-exchange-resins">Cation Exchange Resins</a>
            <a href="/products/anion-exchange-resins">Anion Exchange Resins</a>
            <a href="/products/mixed-bed-resins">Mixed Bed Resins</a>
            <a href="/products/water-softener-resins">Water Softener Resins</a>
            <a href="/products/specialty-resins">Specialty Resins</a>
          </div>
          <div>
            <h4>Contact Us</h4>
            <p>
              <strong style={{ color: "#fff" }}>Factory</strong><br />
              Plot 106/1, Vapi–Silvassa Road,<br />
              GIDC Vapi, Gujarat 396195, India
            </p>
            <p style={{ marginTop: 10 }}>
              <a href="tel:+912602432021">+91 260 2432021</a>
              <a href="mailto:info@toyotachemicals.co.in">info@toyotachemicals.co.in</a>
            </p>
            <a className="btn btn-green" style={{ marginTop: 12 }} href="#enquiry-form">
              Enquire Now →
            </a>
          </div>
        </div>
        <div className="wrap f-bottom">
          <span>© 2026 Toyota Chemical Industries Private Limited. All Rights Reserved.</span>
          <span>
            <a href="/privacy-policy">Privacy Policy</a> ·{" "}
            <a href="/terms">Terms &amp; Conditions</a> · <a href="/sitemap">Sitemap</a>
          </span>
        </div>
      </footer> */}

      {/* <div className="sticky">
        <a className="btn btn-navy" href="tel:+912602432021">Call</a>
        <a className="btn btn-green" href="https://wa.me/919898701010">WhatsApp</a>
        <a className="btn btn-ghost" href="#enquiry-form">Enquire</a>
      </div> */}
    </div>
  );
}

export default ContactUs;