import React from "react";
import { Link } from "react-router-dom";
import "./About.css";
import Quality from "./Quality-certifications";

const About = () => {
  return (
    <>
      {/* Skip Link */}
      {/* <a className="skip" href="#main">
        Skip to content
      </a> */}

      {/* Header */}
      {/* <header>
        <div className="wrap bar">
          <Link className="logo" to="/">
            <img
              src="/images/toyota-chemical-industries-logo.png"
              alt="Toyota Chemical Industries"
            />
          </Link>

          <nav aria-label="Main">
            <Link to="/">Home</Link>
            <Link className="active" to="/about">
              About Us
            </Link>
            <Link to="/products">Products</Link>
            <Link to="/applications">Applications</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/contact">Contact Us</Link>

            <Link className="btn btn-green" to="/contact">
              Get In Touch
            </Link>
          </nav>

          <button className="burger" aria-label="Open menu">
            ☰
          </button>
        </div>
      </header> */}

      {/* <main id="main"> */}

        {/* HERO */}
        <section className="hero" id="hero">

          <div
            className="hero-img1"
            role="img"
            aria-label="Water droplet — purified water produced with Toyota ion exchange resin"
          ></div>

          <div className="hero-fade"></div>

          <div className="wrap hero-inner">

            {/* <p className="crumb">
              <Link to="/">Home</Link> › About Us
            </p> */}

            <div className="hero-copy">

              <p className="eyebrow">
                About Us
              </p>

              <h1>
                An Ion Exchange Resin Manufacturer Since 1972
                <span className="accent">
                  Purifying Water. Empowering Progress.
                </span>
              </h1>

              <p className="lede">
                Since 1972, Toyota Chemical Industries has made ion exchange
                resin — and nothing else — at its own polymerisation plant in
                GIDC Vapi, Gujarat. This page is the evidence behind that
                sentence: the factory, the process, the tests we run on every
                batch, and the people who answer when your plant drifts off
                specification.
              </p>

              <Link className="btn btn-navy" to="/contact">
                Get In Touch →
              </Link>

            </div>

            <div className="trust-card">

              <div>
                <div className="ico">◆</div>
                <b>50+</b>
                <span>Years of Excellence</span>
              </div>

              <div>
                <div className="ico">◆</div>
                <b>ISO 9001 &amp; 14001</b>
                <span>Certified Manufacturing</span>
              </div>

              <div>
                <div className="ico">◆</div>
                <b>Own Plant</b>
                <span>GIDC Vapi, Gujarat</span>
              </div>

              <div>
                <div className="ico">◆</div>
                <b>Expert</b>
                <span>Technical Support</span>
              </div>

            </div>

          </div>
        </section>

                {/* OUR STORY */}
        <section id="story">
          <div className="wrap split">

            <div>

              <p className="sec-eyebrow">Our Story</p>

              <h2>A Legacy Built on Trust and Innovation</h2>

              <p style={{ marginTop: "14px" }}>
                For over five decades we have stayed with one craft:
                ion exchange. Toyota Chemical Industries has been an
                ion exchange resin manufacturer since 1972, when the
                polymerisation facility at GIDC Vapi was commissioned
                to close a real gap — Indian plants at the time depended
                on imported resin with long lead times.
              </p>

              <p style={{ marginTop: "12px" }}>
                Choosing Toyota means choosing accumulated knowledge.
                Crosslinking, bead strength, uniformity and
                functional-group density are determined during
                manufacturing, ensuring long-term performance and
                consistency from batch to batch.
              </p>

              <Link
                className="btn btn-ghost"
                style={{ marginTop: "22px" }}
                to="/quality-certifications"
              >
                Learn More About Our Quality →
              </Link>

            </div>

            {/* VALUES */}

            <div className="values">

              <p className="sec-eyebrow">
                Our Values
              </p>

              <div className="row">
                <div className="vico">◈</div>

                <div>
                  <h4>Quality First</h4>
                  <p>
                    Every resin grade is manufactured under
                    strict quality standards with complete
                    batch testing.
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="vico">◈</div>

                <div>
                  <h4>Innovation</h4>
                  <p>
                    Continuous improvements in cation,
                    anion and mixed bed resin technology.
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="vico">◈</div>

                <div>
                  <h4>Sustainability</h4>
                  <p>
                    Responsible manufacturing under
                    ISO 14001 environmental standards.
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="vico">◈</div>

                <div>
                  <h4>Customer Success</h4>
                  <p>
                    Technical support before and after
                    installation to maximize plant performance.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* FACILITY */}

        <section className="tint" id="facility">

          <div className="wrap split">

            <div className="fac-img">

              <img
                src="about2img.png"
                alt="Toyota Chemical Industries Factory"
              />

            </div>

            <div>

              <p className="sec-eyebrow">
                Our Facility
              </p>

              <h2>
                State-of-the-Art Manufacturing in GIDC Vapi
              </h2>

              <p style={{ marginTop: "14px" }}>
                Our manufacturing facility on the
                Vapi–Silvassa road is equipped with
                modern polymerisation, functionalisation,
                testing and packing technology.
              </p>

              <h3>Polymerisation & Functionalisation</h3>

              <p>
                Strong Acid Cation, Weak Base Anion,
                Strong Base Anion and Mixed Bed
                resins are produced in-house with
                complete quality control.
              </p>

              <h3>Sizing, Screening & Dispatch</h3>

              <p>
                Every resin is screened, classified,
                tested and packed before dispatch,
                ensuring consistent performance in
                industrial water treatment systems.
              </p>

              <div className="fac-cards">

                <div className="fac-card">
                  <span className="ico">▣</span>
                  <b>Advanced Infrastructure</b>
                </div>

                <div className="fac-card">
                  <span className="ico">✓</span>
                  <b>Strict Quality Control</b>
                </div>

                <div className="fac-card">
                  <span className="ico">◎</span>
                  <b>Continuous Innovation</b>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* MILESTONES */}

        <section id="milestones">

          <div className="wrap">

            <p className="sec-eyebrow">
              Our Journey
            </p>

            <h2>
              Milestones in Ion Exchange
            </h2>

            <p
              style={{
                marginTop: "12px",
                maxWidth: "54rem"
              }}
            >
              More than fifty years of innovation,
              manufacturing excellence and customer trust.
            </p>

            <div className="timeline">

              <div className="tl">
                <b>1972 — Founded in Vapi</b>

                <span>
                  Toyota Chemical Industries begins
                  manufacturing ion exchange resins.
                </span>
              </div>

              <div className="tl">
                <b>1995 — Capacity Expansion</b>

                <span>
                  Production expanded to meet growing
                  industrial demand.
                </span>
              </div>

              <div className="tl">
                <b>2024 — ISO Certification</b>

                <span>
                  ISO 9001 & ISO 14001 certified
                  manufacturing systems.
                </span>
              </div>

              <div className="tl">
                <b>2024 — Modern Plant Upgrade</b>

                <span>
                  Production facility upgraded with
                  advanced manufacturing technology.
                </span>
              </div>

            </div>

          </div>

        </section>

                {/* QUALITY CONTROL */}
        <section className="tint" id="quality-control">
          <div className="wrap">

            <p className="sec-eyebrow">Quality Control</p>

            <h2>What We Test on Every Batch</h2>

            <p
              style={{
                marginTop: "12px",
                maxWidth: "54rem",
              }}
            >
              Every batch of resin is tested before dispatch to ensure
              consistent quality and reliable performance in industrial
              water treatment applications.
            </p>

            <div className="specs4">

              <div className="spec">
                <h4>Bead Size Distribution</h4>
                <p>
                  Controlled particle size for predictable pressure drop
                  and better hydraulic performance.
                </p>
              </div>

              <div className="spec">
                <h4>Total Exchange Capacity</h4>
                <p>
                  Ensures expected operating capacity between regeneration
                  cycles.
                </p>
              </div>

              <div className="spec">
                <h4>Sieve Analysis</h4>
                <p>
                  Measures uniformity coefficient and effective bead size.
                </p>
              </div>

              <div className="spec">
                <h4>Moisture & Stability</h4>
                <p>
                  Verifies bead structure and mechanical strength during
                  repeated operating cycles.
                </p>
              </div>

            </div>

            <table className="qc">

              <thead>
                <tr>
                  <th>Test</th>
                  <th>Purpose</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>Bead Size Distribution</td>
                  <td>Maintains predictable pressure drop.</td>
                </tr>

                <tr>
                  <td>Total Exchange Capacity</td>
                  <td>Improves operating cycle length.</td>
                </tr>

                <tr>
                  <td>Sieve Analysis</td>
                  <td>Uniform resin bed performance.</td>
                </tr>

                <tr>
                  <td>Moisture Retention</td>
                  <td>Maintains bead integrity.</td>
                </tr>

                <tr>
                  <td>Mechanical Stability</td>
                  <td>Long resin service life.</td>
                </tr>

              </tbody>

            </table>

            <Link className="link" to="/resources">
              View Technical Data Sheets →
            </Link>

          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section id="certifications">

          <div className="wrap">

            <p className="sec-eyebrow">
              Certifications
            </p>

            <h2>
              Certifications & Standards
            </h2>

            <div className="grid2">

              <div className="box">

                <h4>
                  ISO 9001:2015
                </h4>

                <p>
                  Certified Quality Management System
                  ensuring batch consistency, traceability,
                  and customer satisfaction.
                </p>

              </div>

              <div className="box">

                <h4>
                  ISO 14001:2015
                </h4>

                <p>
                  Environmental Management System
                  ensuring responsible manufacturing
                  and sustainable operations.
                </p>

              </div>

            </div>

            <p
              style={{
                marginTop: "16px",
                maxWidth: "54rem",
              }}
            >
              Our certifications demonstrate our commitment
              to quality, environmental responsibility and
              continuous improvement.
            </p>

            <Link
              className="link"
              to="/quality-certification"
            >
              Read More →
            </Link>

          </div>

        </section>

        {/* BOARD OF DIRECTORS */}

        <section className="tint" id="people">

          <div className="wrap">

            <p className="sec-eyebrow">
              Board of Directors
            </p>

            <h2>
              Meet Our Leadership
            </h2>

            <p
              style={{
                marginTop: "12px",
                maxWidth: "56rem",
              }}
            >
              Toyota Chemical Industries is led by experienced
              professionals dedicated to quality manufacturing,
              technical excellence and customer satisfaction.
            </p>

            <div className="board">

              {/* Director 1 */}

              <article className="bcard">

                <div className="bphoto">

                  <img
                    src="about3img.png"
                    alt="Manoj G Oza"
                  />

                  <div className="plate">
                    <b>Manoj G Oza</b>
                    <span>Managing Director</span>
                  </div>

                </div>

                <div className="bbody">

                  <p>
                    More than five decades of leadership in
                    the water treatment industry, guiding
                    Toyota Chemical Industries with a strong
                    commitment to innovation and quality.
                  </p>

                  <Link className="li" to="/contact">
                    Contact →
                  </Link>

                </div>

              </article>

              {/* Director 2 */}

              <article className="bcard">

                <div className="bphoto">

                  <img
                    src="about4.png"
                    alt="Kumar S Oza"
                  />

                  <div className="plate">
                    <b>Kumar S Oza</b>
                    <span>
                      Joint Managing Director &
                      Technical Director
                    </span>
                  </div>

                </div>

                <div className="bbody">

                  <p>
                    Expert in polymer chemistry and
                    ion exchange resin technology,
                    leading manufacturing excellence
                    and research.
                  </p>

                  <Link
                    className="li"
                    to="/resources"
                  >
                    Technical Resources →
                  </Link>

                </div>

              </article>

              {/* Director 3 */}

              <article className="bcard">

                <div className="bphoto">

                  <img
                    src="about5.png"
                    alt="Pariksheet M Oza"
                  />

                  <div className="plate">
                    <b>Pariksheet M Oza</b>
                    <span>Director</span>
                  </div>

                </div>

                <div className="bbody">

                  <p>
                    Responsible for procurement,
                    operations and customer
                    relationship management across
                    India.
                  </p>

                  <a
                    className="li"
                    href="https://wa.me/919898701010"
                  >
                    WhatsApp →
                  </a>

                </div>

              </article>

            </div>

          </div>

        </section>

                {/* MANUFACTURER */}
        <section id="manufacturer">
          <div className="wrap">

            <p className="sec-eyebrow">
              Manufacturer, Not a Trader
            </p>

            <h2>
              What Buying Directly from the Plant Means
            </h2>

            <ul className="bul">

              <li>
                <b>Traceability.</b> Every batch is fully traceable with
                complete quality records.
              </li>

              <li>
                <b>Consistency.</b> Same formulation, same manufacturing
                process and same quality every order.
              </li>

              <li>
                <b>Fast Delivery.</b> Stock available directly from our
                manufacturing facility.
              </li>

              <li>
                <b>Low Minimum Order.</b> Starting from only 25 Litres.
              </li>

              <li>
                <b>Technical Support.</b> Direct support from our
                manufacturing and technical team.
              </li>

              <li>
                <b>Pan India Supply.</b> Supplying industries across
                Gujarat and all over India.
              </li>

            </ul>

          </div>
        </section>

        {/* CTA */}

        <section className="cta" id="enquire">

          <div className="wrap">

            <h2>
              See the Plant or Send Us Your Requirement
            </h2>

            <p>
              Visit our manufacturing facility or share your application.
              Our technical team will recommend the right resin grade.
            </p>

            <div className="btns">

              <Link
                className="btn btn-green"
                to="/contact"
              >
                Get a Quotation
              </Link>

              <a
                className="btn btn-ghost"
                href="https://wa.me/919898701010"
              >
                WhatsApp Us
              </a>

              <a
                className="btn btn-ghost"
                href="tel:+912602432021"
              >
                Call Factory
              </a>

            </div>

          </div>

        </section>

        {/* FAQ */}

        <section className="faq" id="faq">

          <div className="wrap">

            <p className="sec-eyebrow">
              FAQ
            </p>

            <h2>
              Frequently Asked Questions
            </h2>

            <details open>
              <summary>
                <h3>
                  When was Toyota Chemical Industries established?
                </h3>
              </summary>

              <p>
                Toyota Chemical Industries was established in 1972
                in Vapi, Gujarat and has over 50 years of
                manufacturing experience.
              </p>
            </details>

            <details>
              <summary>
                <h3>
                  Where is your manufacturing facility?
                </h3>
              </summary>

              <p>
                Our manufacturing plant is located at
                GIDC Vapi, Gujarat, India.
              </p>
            </details>

            <details>
              <summary>
                <h3>
                  Are you a manufacturer?
                </h3>
              </summary>

              <p>
                Yes. We manufacture ion exchange resins in our
                own facility rather than importing or repacking.
              </p>
            </details>

            <details>
              <summary>
                <h3>
                  Which certifications do you hold?
                </h3>
              </summary>

              <p>
                We are certified under
                ISO 9001:2015 and ISO 14001:2015.
              </p>
            </details>

            <details>
              <summary>
                <h3>
                  Can I visit your factory?
                </h3>
              </summary>

              <p>
                Yes. Factory visits are welcome with prior
                appointment.
              </p>
            </details>

          </div>

        </section>

      {/* </main> */}

      {/* FOOTER */}

      {/* <footer>

        <div className="wrap f-grid">

          <div>

            <img
              src="/images/toyota-chemical-industries-logo-white.png"
              alt="Toyota Chemical Industries"
            />

            <p>
              Leading manufacturer of Cation, Anion and Mixed Bed
              Ion Exchange Resins since 1972.
            </p>

          </div>

          <div>

            <h4>Quick Links</h4>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/products">Products</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/contact">Contact Us</Link>

          </div>

          <div>

            <h4>Products</h4>

            <Link to="/products/cation-exchange-resins">
              Cation Exchange Resins
            </Link>

            <Link to="/products/anion-exchange-resins">
              Anion Exchange Resins
            </Link>

            <Link to="/products/mixed-bed-resins">
              Mixed Bed Resins
            </Link>

            <Link to="/products/water-softener-resins">
              Water Softener Resins
            </Link>

          </div>

          <div>

            <h4>Contact Us</h4>

            <p>
              Plot 106/1,<br />
              Vapi–Silvassa Road,<br />
              GIDC Vapi,<br />
              Gujarat 396195
            </p>

            <a href="tel:+912602432021">
              +91 260 2432021
            </a>

            <br />

            <a href="mailto:info@toyotachemicals.co.in">
              info@toyotachemicals.co.in
            </a>

            <br />

            <Link
              className="btn btn-green"
              to="/contact"
            >
              Enquire Now →
            </Link>

          </div>

        </div>

        <div className="wrap f-bottom">

          <span>
            © 2026 Toyota Chemical Industries Pvt. Ltd.
            All Rights Reserved.
          </span>

          <span>

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            {" • "}

            <Link to="/terms">
              Terms & Conditions
            </Link>

            {" • "}

            <Link to="/sitemap">
              Sitemap
            </Link>

          </span>

        </div>

      </footer>

      {/* Sticky Buttons */}

      {/* <div className="sticky">

        <a
          className="btn btn-navy"
          href="tel:+912602432021"
        >
          Call
        </a>

        <a
          className="btn btn-green"
          href="https://wa.me/919898701010"
        >
          WhatsApp
        </a>

        <Link
          className="btn btn-ghost"
          to="/contact"
        >
          Enquire
        </Link>

      </div> */ }

    </>
  );
};

export default About;