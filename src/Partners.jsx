import React from "react";
import { Link } from "react-router-dom";
import "./Partners.css"

const Partners = () => {
  return (
    <main id="main">

      {/* ================= HERO ================= */}

      <section className="hero" id="hero">
        <div
          className="hero-imgpar"
          role="img"
          aria-label="Ion exchange resin vessels in a DM plant built by an OEM partner"
        ></div>

        <div className="hero-fade"></div>

        <div className="wrap hero-inner">

          {/* <p className="crumb">
            <Link to="/">Home</Link> &nbsp;›&nbsp; OEM / Dealer Partners
          </p> */}

          <div className="hero-copy">

            <p className="eyebrow">
              OEM, Dealer &amp; Fabricator Partners
            </p>

            <h1>
              Your Customer
              <span className="accent">
                Stays Your Customer.
              </span>
            </h1>

            <p className="lede">
              You spent years earning that relationship.
              Becoming an ion exchange resin dealer partner
              should not put it at risk.
              Our commitment is written down and short:
              we supply through you, never around you.
            </p>

            <div className="hero-cta">

              <a
                href="#partner-form"
                className="btn btn-navy"
              >
                Apply to Partner With Us →
              </a>

              <a
                href="https://wa.me/919898701010"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                WhatsApp Us
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* ================= STATS ================= */}

      <section className="partner-stats">

        <div className="wrap">

          <div className="stats">

            <div>
              <b>Since 1972</b>
              <span>
                manufacturer, not a trader
              </span>
            </div>

            <div>
              <b>Own Plant, GIDC Vapi</b>
              <span>
                stock held, no import wait
              </span>
            </div>

            <div>
              <b>MOQ 25 Litres</b>
              <span>
                small lots are normal business
              </span>
            </div>

            <div>
              <b>Technical Backing</b>
              <span>
                we support you in front of your client
              </span>
            </div>

          </div>

        </div>

      </section>

      {/* ================= COMMITMENT ================= */}

      <section id="commitment">

        <div className="wrap">

          <div className="pledge">

            <p className="sec-eyebrow">
              The Commitment
            </p>

            <h2>
              Four things we put in writing before you
              send us a single customer
            </h2>

            <p
              style={{
                color: "#C4D5EE",
                marginTop: "12px",
                maxWidth: "52rem",
              }}
            >
              Every OEM, dealer and DM plant fabricator
              asks the same question:
              <em>
                {" "}
                if I introduce my customer to the
                manufacturer, will the manufacturer
                eventually go around me?
              </em>

              It is a fair question because it has
              happened to many people in this trade.

              We answer it first, before any commercial
              discussion.
            </p>

            <div className="clauses">

              <div className="clause">

                <h3>1. No bypass. Ever.</h3>

                <p>
                  We never approach your end customer
                  directly.
                  Not for repeat orders,
                  another grade,
                  or through a third party.
                  Every account you introduce remains
                  registered to you.
                </p>

              </div>

              <div className="clause">

                <h3>2. No quoting behind you.</h3>

                <p>
                  If your customer contacts us directly,
                  we immediately route the enquiry
                  back to you.
                  You quote.
                  We manufacture and supply.
                </p>

              </div>

              <div className="clause">

                <h3>
                  3. Customer details stay confidential.
                </h3>

                <p>
                  Your customer's information is used
                  only to fulfil that order.
                  We never market to them,
                  never build our own database
                  from your accounts,
                  and never share the details.
                </p>

              </div>

              <div className="clause">

                <h3>
                  4. Technical support behind you.
                </h3>

                <p>
                  Our engineers assist with
                  site visits,
                  resin selection,
                  commissioning,
                  troubleshooting,
                  and technical discussions—
                  always as your supplier,
                  never as your competitor.
                </p>

              </div>

            </div>

            <p className="sign">
              These commitments are part of our partner
              agreement—not just words on a website.
            </p>

          </div>

        </div>

      </section>
            {/* ================= WHO WE PARTNER WITH ================= */}

      <section className="tint" id="who">
        <div className="wrap">

          <p className="sec-eyebrow">
            Who We Partner With
          </p>

          <h2>
            If you build it, service it or stock it,
            we supply it.
          </h2>

          <p className="sub">
            Ion exchange resin is a component in what
            you sell. We manufacture that component,
            allowing you to focus on your customers.
          </p>

          <div className="cards4">

            <div className="card">
              <h3>DM Plant Fabricators</h3>

              <p>
                We supply cation, anion and mixed bed
                resins for demineralization plants,
                water softeners and industrial systems.
              </p>
            </div>

            <div className="card">
              <h3>Water Treatment OEMs</h3>

              <p>
                Reliable resin grades backed by
                technical documentation for equipment
                manufacturers and system builders.
              </p>
            </div>

            <div className="card">
              <h3>Dealers &amp; Stockists</h3>

              <p>
                Protected accounts, dependable stock
                availability and transparent pricing
                for regional distributors.
              </p>
            </div>

            <div className="card">
              <h3>Service &amp; AMC Companies</h3>

              <p>
                Resin replacement support,
                technical assistance and fast
                availability for maintenance
                contracts across India.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section id="benefits">

        <div className="wrap">

          <p className="sec-eyebrow">
            What You Get
          </p>

          <h2>
            Everything a resin dealer partner needs
          </h2>

          <div className="grid2">

            <div className="box">
              <h4>
                Protected Accounts
              </h4>

              <p>
                The customer you introduce stays
                registered to you.
                We never bypass our partners.
              </p>
            </div>

            <div className="box">
              <h4>
                Ready Stock
              </h4>

              <p>
                Manufacturing and inventory at our
                Vapi plant means shorter delivery
                times and dependable supply.
              </p>
            </div>

            <div className="box">
              <h4>
                Low Minimum Order
              </h4>

              <p>
                Orders from 25 litres upwards
                are accepted, making inventory
                management easier.
              </p>
            </div>

            <div className="box">
              <h4>
                Technical Documentation
              </h4>

              <p>
                Every resin grade includes
                Technical Data Sheets with
                bead size, exchange capacity,
                functional group and operating limits.
              </p>
            </div>

            <div className="box">
              <h4>
                Grade Matching Support
              </h4>

              <p>
                Send your customer's existing
                resin specification and we'll
                recommend the nearest Toyota
                Chemical equivalent.
              </p>
            </div>

            <div className="box">
              <h4>
                Consistent Quality
              </h4>

              <p>
                Manufactured under ISO certified
                processes so every batch performs
                consistently and reliably.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="tint" id="how-it-works">

        <div className="wrap">

          <p className="sec-eyebrow">
            How It Works
          </p>

          <h2>
            Becoming a Partner in Four Steps
          </h2>

          <div className="steps">

            <div className="step">

              <div className="n">1</div>

              <h3>Contact Us</h3>

              <p>
                Tell us about your business,
                territory and resin requirements.
              </p>

            </div>

            <div className="step">

              <div className="n">2</div>

              <h3>Agreement</h3>

              <p>
                Receive our written no-bypass
                commitment before introducing
                any customer.
              </p>

            </div>

            <div className="step">

              <div className="n">3</div>

              <h3>Register Accounts</h3>

              <p>
                The customers you introduce
                are permanently protected
                under your dealership.
              </p>

            </div>

            <div className="step">

              <div className="n">4</div>

              <h3>Supply & Support</h3>

              <p>
                Receive stock, technical
                assistance, documentation
                and engineering support
                whenever required.
              </p>

            </div>

          </div>

        </div>

      </section>
            {/* ================= TERRITORY ================= */}

      <section id="territory">
        <div className="wrap">

          <p className="sec-eyebrow">
            Territory &amp; Supply
          </p>

          <h2>
            Where We Supply Our Partners
          </h2>

          <p className="sub">
            All resin grades are manufactured and stocked
            at our GIDC Vapi plant. We regularly supply
            partners across Gujarat and throughout India.
          </p>

          <div className="grid2">

            <div className="box">
              <h4>Primary Supply Areas</h4>

              <ul>
                <li>✔ Vapi</li>
                <li>✔ Valsad</li>
                <li>✔ Daman</li>
                <li>✔ Silvassa</li>
                <li>✔ Surat</li>
              </ul>
            </div>

            <div className="box">
              <h4>Pan India Supply</h4>

              <p>
                Orders are dispatched from our
                Vapi manufacturing facility and
                Mumbai office to customers across
                India with reliable logistics support.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= PARTNER FORM ================= */}

      <section
        className="tint"
        id="partner-form"
      >

        <div className="wrap formwrap">

          {/* Left Content */}

          <div>

            <p className="sec-eyebrow">
              Partner Enquiry
            </p>

            <h2>
              Become Our Dealer Partner
            </h2>

            <p className="sub">
              Complete the enquiry form and our
              management team will contact you
              with dealership terms and technical
              support information.
            </p>

            <div className="assure">

              <b>
                Your customer information is always
                protected.
              </b>

              <p>
                We never ask for your customer list.
                Every registered account remains
                under your dealership.
              </p>

            </div>

          </div>

          {/* Right Form */}

          <div className="form-card">

            <form>

              <div className="fgrid">

                <div className="f">

                  <label htmlFor="name">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                  />

                </div>

                <div className="f">

                  <label htmlFor="company">
                    Company Name *
                  </label>

                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                  />

                </div>

              </div>

              <div className="fgrid">

                <div className="f">

                  <label htmlFor="email">
                    Email *
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                  />

                </div>

                <div className="f">

                  <label htmlFor="phone">
                    Phone / WhatsApp *
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                  />

                </div>

              </div>

              <div className="fgrid">

                <div className="f">

                  <label htmlFor="type">
                    Business Type
                  </label>

                  <select
                    id="type"
                    name="type"
                  >

                    <option value="">
                      Select
                    </option>

                    <option>
                      DM Plant Fabricator
                    </option>

                    <option>
                      Water Treatment OEM
                    </option>

                    <option>
                      Dealer / Stockist
                    </option>

                    <option>
                      AMC / Service Company
                    </option>

                    <option>
                      Other
                    </option>

                  </select>

                </div>

                <div className="f">

                  <label htmlFor="area">
                    Working Area
                  </label>

                  <input
                    type="text"
                    id="area"
                    name="area"
                    placeholder="Example : Vapi, Surat"
                  />

                </div>

              </div>

              <div className="fgrid">

                <div className="f">

                  <label htmlFor="grades">
                    Resin Grades
                  </label>

                  <input
                    type="text"
                    id="grades"
                    name="grades"
                    placeholder="Cation, Anion..."
                  />

                </div>

                <div className="f">

                  <label htmlFor="volume">
                    Monthly Volume
                  </label>

                  <input
                    type="text"
                    id="volume"
                    name="volume"
                    placeholder="1000 Litres"
                  />

                </div>

              </div>

              <div className="f">

                <label htmlFor="message">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your business..."
                ></textarea>

              </div>

              <div className="check">

                <input
                  type="checkbox"
                  id="consent"
                  required
                />

                <label htmlFor="consent">
                  I agree to be contacted regarding
                  dealership opportunities.
                </label>

              </div>

              <button
                type="submit"
                className="btn btn-navy"
              >
                Send Partner Enquiry →
              </button>

            </form>

          </div>

        </div>

      </section>
            {/* ================= FAQ ================= */}

      <section className="faq" id="faq">

        <div className="wrap">

          <p className="sec-eyebrow">
            FAQ
          </p>

          <h2>
            Questions Partners Ask Us
          </h2>

          <details open>

            <summary>
              <h3>
                If I introduce my customer, will you sell directly to them later?
              </h3>
            </summary>

            <p>
              No. Every registered customer remains
              associated with your dealership.
              We never bypass our partners.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                Do you protect dealer margins?
              </h3>
            </summary>

            <p>
              Yes. Dealer pricing, account protection,
              and transparent supply policies help
              maintain healthy business margins.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                What is the minimum order quantity?
              </h3>
            </summary>

            <p>
              Our minimum order quantity is
              25 Litres. Small and bulk orders
              are both welcome.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                Will your engineers support our projects?
              </h3>
            </summary>

            <p>
              Yes. We assist with resin selection,
              commissioning, troubleshooting,
              and technical guidance whenever required.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                Can you match another resin brand?
              </h3>
            </summary>

            <p>
              Yes. Send us your existing resin
              specifications and our engineers
              will recommend the closest
              Toyota Chemical equivalent.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                How quickly can you supply resin?
              </h3>
            </summary>

            <p>
              Stock is maintained at our
              Vapi manufacturing facility,
              allowing quick dispatch
              across Gujarat and India.
            </p>

          </details>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section
        className="cta"
        id="cta"
      >

        <div className="wrap">

          <h2>
            Bring Us the Order.
            Keep the Customer.
          </h2>

          <p>
            Join Toyota Chemical Industries as an
            OEM, Dealer or Water Treatment Partner
            and receive protected accounts,
            dependable supply,
            technical support,
            and premium resin quality.
          </p>

          <div className="btns">

            <a
              href="#partner-form"
              className="btn btn-green"
            >
              Apply to Partner With Us
            </a>

            <a
              href="https://wa.me/919898701010"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              WhatsApp Us
            </a>

            <a
              href="tel:+912602432021"
              className="btn btn-ghost"
            >
              Call the Factory
            </a>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Partners;