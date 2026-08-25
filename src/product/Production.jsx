import React from "react";
import { Link } from "react-router-dom";
import "./production.css"

const Production = () => {
  return (
    <main id="main">

      {/* ================= HERO ================= */}

      <section className="hero" id="hero">
        <div
          className="hero-img4"
          role="img"
          aria-label="Cation and anion ion exchange resin beads manufactured in Vapi, Gujarat"
        ></div>

        <div className="hero-fade"></div>

        <div className="wrap hero-inner">

          {/* <p className="crumb">
            <Link to="/">Home</Link> &nbsp;›&nbsp; Products
          </p> */}

          <div className="hero-copy">

            <p className="eyebrow">
              Our Products
            </p>

            <h1>
              Ion Exchange Resins
              <span className="accent">
                Every type. One plant. Thirteen grades.
              </span>
            </h1>

            <p className="lede">
              Cation, anion, mixed bed, water softener and specialty
              resins — all polymerised, sized and tested at our own
              facility in GIDC Vapi. Whatever is in your vessel today,
              there is a Toyota grade built for that duty, and a
              technical data sheet that proves it.
            </p>

            <div className="hero-cta">

              <a
                href="#grades"
                className="btn btn-navy"
              >
                See all 13 grades →
              </a>

              <Link
                to="/resources"
                className="btn btn-ghost"
              >
                Download a TDS →
              </Link>

            </div>

          </div>

          <div className="trust">

            <div>
              13 Production Grades
              <span>
                one supplier for the whole plant
              </span>
            </div>

            <div>
              ISO 9001 &amp; 14001
              <span>
                certified for resin manufacture
              </span>
            </div>

            <div>
              MOQ 25 Litres
              <span>
                25–3,000 L is everyday supply
              </span>
            </div>

            <div>
              TDS On Request
              <span>
                bead size · capacity · sieve analysis
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* ================= TYPES ================= */}

      <section id="types">

        <div className="wrap">

          <p className="sec-eyebrow">
            Start Here
          </p>

          <h2>
            The types of ion exchange resin — and which one
            your process needs
          </h2>

          <p className="sub">
            Almost every industrial water problem resolves to one
            of four resin families. Get the family right and the
            grade choice becomes simple; get it wrong and no
            amount of quality will save the bed.
          </p>

          <div className="cats">

            {/* ================= CARD 1 ================= */}

            <article className="cat">

              <img
                src="ION1.png"
                alt="Amber cation exchange resin beads"
              />

              <div className="b">

                <span className="tag">
                  6 grades
                </span>

                <h3>
                  Cation Exchange Resins
                </h3>

                <p>
                  Remove positively charged ions —
                  calcium, magnesium, sodium,
                  iron and heavy metals.
                  Used in water softening,
                  demineralisation,
                  DM plants and dealkalisation.
                </p>

                <Link
                  className="link"
                  to="/products/cation-exchange-resins"
                >
                  Explore cation resins →
                </Link>

              </div>

            </article>

            {/* ================= CARD 2 ================= */}

            <article className="cat">

              <img
                src="ION2.png"
                alt="White anion exchange resin beads"
              />

              <div className="b">

                <span className="tag">
                  6 grades
                </span>

                <h3>
                  Anion Exchange Resins
                </h3>

                <p>
                  Remove negatively charged ions
                  such as chloride, sulphate,
                  nitrate, silica and carbonic acid.
                  Used in DM plants and
                  demineralisation systems.
                </p>

                <Link
                  className="link"
                  to="/products/anion-exchange-resins"
                >
                  Explore anion resins →
                </Link>

              </div>

            </article>

            {/* ================= CARD 3 ================= */}

            <article className="cat">

              <img
                src="ION3.png"
                alt="Mixed bed resin beads"
              />

              <div className="b">

                <span className="tag">
                  Ultrapure
                </span>

                <h3>
                  Mixed Bed Resins
                </h3>

                <p>
                  Cation and anion resin mixed
                  together for ultrapure water,
                  condensate polishing,
                  polishing after DM plants
                  and high purity applications.
                </p>

                <Link
                  className="link"
                  to="/products/mixed-bed-resins"
                >
                  Explore mixed bed resins →
                </Link>

              </div>

            </article>

            {/* ================= CARD 4 ================= */}

            <article className="cat">

                       
  <video
    className="why-video"
    autoPlay
    muted
    loop
    playsInline
    controls={false}
  >
    <source src="/Video Project.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>


              <div className="b">

                <span className="tag">
                  Highest Demand
                </span>

                <h3>
                  Water Softener Resins
                </h3>

                <p>
                  Strong acid cation grades used
                  in industrial softeners,
                  cooling water,
                  boiler feed water
                  and process water treatment.
                </p>

                <Link
                  className="link"
                  to="/products/water-softener-resins"
                >
                  Explore softener resins →

                </Link>

              </div>

            </article>

                        {/* ================= CARD 5 ================= */}

            <article className="cat plain">

              <div className="b" style={{ paddingTop: "34px" }}>

                <span className="tag">
                  Specialty
                </span>

                <h3>
                  Chelating &amp; Indicator Resins
                </h3>

                <p>
                  Selective resins for metal recovery,
                  heavy metal removal from industrial
                  wastewater, and indicator resins
                  that change colour after exhaustion.
                </p>

                <Link
                  className="link"
                  to="/products/specialty-resins"
                >
                  Explore specialty resins →
                </Link>

              </div>

            </article>

            {/* ================= CARD 6 ================= */}

            <article className="cat plain">

              <div className="b" style={{ paddingTop: "34px" }}>

                <span className="tag">
                  Not Sure?
                </span>

                <h3>
                  Choose by Application Instead
                </h3>

                <p>
                  If you know the application but not
                  the resin, browse by process such as
                  DM Plant, Water Softener,
                  Boiler Feed, Condensate Polishing,
                  ETP and Dealkalisation.
                </p>

                <Link
                  className="link"
                  to="/applications"
                >
                  Browse by Application →
                </Link>

              </div>

            </article>

          </div>
        </div>
      </section>

      {/* ================= GRADE TABLE ================= */}

      <section
        className="tint"
        id="grades"
      >

        <div className="wrap">

          <p className="sec-eyebrow">
            The Full Range
          </p>

          <h2>
            All 13 Ion Exchange Resin Grades
          </h2>

          <p className="sub">
            ★ indicates the most popular production grades.
            Full Technical Data Sheets are available on request.
          </p>

          <div className="tblwrap">

            <table className="tbl">

              <thead>

                <tr>
                  <th>Grade</th>
                  <th>Resin Type</th>
                  <th>Primary Application</th>
                  <th>Notes</th>
                </tr>

              </thead>

              <tbody>

                {/* ================= CATION ================= */}

                <tr className="grp">
                  <td colSpan={4}>
                    Cation Exchange Resins
                  </td>
                </tr>

                <tr>
                  <td>
                    <Link to="/products/cation-exchange-resins/c60-softener-resin">
                      C 60
                    </Link>
                  </td>

                  <td>Strong Acid Cation (Gel)</td>

                  <td>Water Softening</td>

                  <td>
                    Standard softener resin for
                    industrial feed water.
                  </td>
                </tr>

                <tr>

                  <td>
                    <Link to="/products/cation-exchange-resins/c80-water-softener-resin">
                      C 80
                    </Link>{" "}
                    <span className="star">★</span>
                  </td>

                  <td>
                    High Crosslink SAC
                  </td>

                  <td>
                    Heavy Duty Softening
                  </td>

                  <td>
                    Suitable for hot,
                    chlorinated and hard water.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/cation-exchange-resins/c100h-dm-plant-resin">
                      C 100 H
                    </Link>{" "}
                    <span className="star">★</span>
                  </td>

                  <td>
                    Hydrogen Form SAC
                  </td>

                  <td>
                    DM Plant
                  </td>

                  <td>
                    First bed demineralisation resin.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/cation-exchange-resins/c100na-demineralisation-resin">
                      C 100 Na
                    </Link>
                  </td>

                  <td>
                    Sodium Form SAC
                  </td>

                  <td>
                    Softening
                  </td>

                  <td>
                    General industrial application.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/cation-exchange-resins/c100mp-macroporous-cation-resin">
                      C 100 MP
                    </Link>
                  </td>

                  <td>
                    Macroporous SAC
                  </td>

                  <td>
                    Organic Fouling Water
                  </td>

                  <td>
                    High mechanical strength.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/cation-exchange-resins/wc50-weak-acid-cation-resin">
                      WC 50
                    </Link>
                  </td>

                  <td>
                    Weak Acid Cation
                  </td>

                  <td>
                    Dealkalisation
                  </td>

                  <td>
                    High alkalinity removal.
                  </td>

                </tr>

                {/* ================= ANION ================= */}

                <tr className="grp">
                  <td colSpan={4}>
                    Anion Exchange Resins
                  </td>
                </tr>

                <tr>

                  <td>
                    <Link to="/products/anion-exchange-resins/a400-strong-base-anion-resin">
                      A 400
                    </Link>{" "}
                    <span className="star">★</span>
                  </td>

                  <td>
                    Type-I Strong Base
                  </td>

                  <td>
                    DM Plant
                  </td>

                  <td>
                    Excellent silica removal.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/anion-exchange-resins/a400mb-mixed-bed-anion-resin">
                      A 400 MB
                    </Link>
                  </td>

                  <td>
                    Type-I SBA
                  </td>

                  <td>
                    Mixed Bed
                  </td>

                  <td>
                    Used with cation resin.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/anion-exchange-resins/a600mp-macroporous-anion-resin">
                      A 600 MP
                    </Link>
                  </td>

                  <td>
                    Macroporous SBA
                  </td>

                  <td>
                    Organic Water
                  </td>

                  <td>
                    Organic fouling resistance.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/anion-exchange-resins/a410-type-2-anion-resin">
                      A 410
                    </Link>
                  </td>

                  <td>
                    Type-II SBA
                  </td>

                  <td>
                    DM Plant
                  </td>

                  <td>
                    High regeneration efficiency.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/anion-exchange-resins/a610mp-macroporous-anion-resin">
                      A 610 MP
                    </Link>
                  </td>

                  <td>
                    Macroporous Type-II
                  </td>

                  <td>
                    Organic Water
                  </td>

                  <td>
                    Longer operating life.
                  </td>

                </tr>

                <tr>

                  <td>
                    <Link to="/products/anion-exchange-resins/a650mp-weak-base-anion-resin">
                      A 650 MP
                    </Link>
                  </td>

                  <td>
                    Weak Base Anion
                  </td>

                  <td>
                    Acid Removal
                  </td>

                  <td>
                    Protects strong base resin.
                  </td>

                </tr>

                {/* ================= MIXED BED ================= */}

                <tr className="grp">
                  <td colSpan={4}>
                    Mixed Bed Resin
                  </td>
                </tr>

                <tr>

                  <td>
                    <Link to="/products/mixed-bed-resins/mb1151-mixed-bed-resin">
                      MB 1151
                    </Link>
                  </td>

                  <td>
                    Mixed Bed Resin
                  </td>

                  <td>
                    Ultrapure Water
                  </td>

                  <td>
                    Final polishing and condensate duty.
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

          <p
            className="sub"
            style={{ marginTop: "20px" }}
          >
            Need detailed specifications?
            <Link to="/resources">
              {" "}Request a Technical Data Sheet →
            </Link>
          </p>

        </div>

      </section>

            {/* ================= HOW TO CHOOSE ================= */}

      <section id="choose">

        <div className="wrap">

          <p className="sec-eyebrow">
            Selection
          </p>

          <h2>
            How to Choose the Right Grade
          </h2>

          <p className="sub">
            Three simple questions decide almost every resin
            selection. Answer these and you'll usually narrow
            your choice down to one or two grades.
          </p>

          <div className="pick">

            <div className="card">

              <h4>
                1. What is the water doing wrong?
              </h4>

              <p>
                Hardness requires a Softener Cation Resin.
                Demineralisation requires both Cation and
                Anion Resin. Residual conductivity after DM
                requires a Mixed Bed Resin. Alkalinity removal
                requires Weak Acid Cation Resin.
              </p>

            </div>

            <div className="card">

              <h4>
                2. How severe is the operating condition?
              </h4>

              <p>
                Hot water, chlorinated water,
                high hardness or organic contamination
                usually requires higher crosslink
                or macroporous resin grades for
                longer service life.
              </p>

            </div>

            <div className="card">

              <h4>
                3. Which resin is already installed?
              </h4>

              <p>
                If your plant is already operating,
                simply share your current resin
                specification and our engineers
                will recommend the nearest Toyota
                Chemical equivalent.
              </p>

            </div>

          </div>

          <div style={{ marginTop: "30px" }}>

            <Link
              className="btn btn-navy"
              to="/contact"
            >
              Ask Us to Confirm Your Grade →
            </Link>

          </div>

        </div>

      </section>

      {/* ================= SPECIFICATIONS ================= */}

      <section
        className="tint"
        id="specifications"
      >

        <div className="wrap">

          <p className="sec-eyebrow">
            Technical Data Sheet
          </p>

          <h2>
            The Three Most Important Specifications
          </h2>

          <p className="sub">
            Every Toyota Chemical resin is supplied
            with a complete Technical Data Sheet (TDS)
            including all operating parameters.
          </p>

          <div className="specs">

            <div className="spec">

              <h4>
                Bead Size
              </h4>

              <p>
                Particle size distribution controls
                pressure drop, flow rate,
                and bed expansion characteristics.
              </p>

            </div>

            <div className="spec">

              <h4>
                Total Exchange Capacity
              </h4>

              <p>
                Determines resin working capacity,
                operating cycle,
                and regeneration interval.
              </p>

            </div>

            <div className="spec">

              <h4>
                Sieve Analysis
              </h4>

              <p>
                Effective size,
                uniformity coefficient
                and particle distribution
                ensure stable performance.
              </p>

            </div>

          </div>

          <p
            className="sub"
            style={{ marginTop: "20px" }}
          >
            Additional information includes
            Matrix Type,
            Functional Group,
            Ionic Form,
            Moisture Content,
            Operating Temperature,
            Operating pH,
            Mechanical Strength
            and Osmotic Stability.
          </p>

        </div>

      </section>

      {/* ================= EQUIVALENCE ================= */}

      <section id="equivalence">

        <div className="wrap">

          <div className="equiv">

            <p className="sec-eyebrow">
              Already Using Another Brand?
            </p>

            <h2>
              We'll Recommend the Equivalent
              Toyota Chemical Grade
            </h2>

            <p
              style={{
                marginTop: "18px",
                maxWidth: "850px",
              }}
            >
              Most customers already have a resin
              installed in their plant.
              Instead of changing the process,
              simply send us your existing
              Technical Data Sheet.
              We'll compare every specification
              and recommend the closest Toyota
              Chemical equivalent.
            </p>

            <ul>

              <li>
                ✔ Resin Type
              </li>

              <li>
                ✔ Matrix Structure
              </li>

              <li>
                ✔ Functional Group
              </li>

              <li>
                ✔ Ionic Form
              </li>

              <li>
                ✔ Bead Size Distribution
              </li>

              <li>
                ✔ Total Exchange Capacity
              </li>

            </ul>

            <Link
              className="btn btn-green"
              to="/contact"
            >
              Send Your Specification →
            </Link>

          </div>

        </div>

      </section>
            {/* ================= FAQ ================= */}

      <section className="faq tint" id="faq">

        <div className="wrap">

          <p className="sec-eyebrow">
            FAQ
          </p>

          <h2>
            Questions About Our Resin Range
          </h2>

          <details open>

            <summary>
              <h3>
                What types of ion exchange resins do you manufacture?
              </h3>
            </summary>

            <p>
              We manufacture Strong Acid Cation,
              Weak Acid Cation,
              Strong Base Anion,
              Weak Base Anion,
              Mixed Bed,
              Water Softener,
              Chelating and
              Specialty Ion Exchange Resins
              for industrial water treatment.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                Which resin should I use in a DM Plant?
              </h3>
            </summary>

            <p>
              A standard DM Plant normally uses
              Strong Acid Cation Resin (Hydrogen Form)
              followed by a
              Strong Base Anion Resin.
              For ultrapure water,
              Mixed Bed Resin is used
              as the polishing stage.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                Which resin is used in a water softener?
              </h3>
            </summary>

            <p>
              Water softeners generally use
              Strong Acid Cation Resin
              in Sodium Form
              to remove hardness ions like
              Calcium and Magnesium.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                Can I request a Technical Data Sheet?
              </h3>
            </summary>

            <p>
              Yes.
              Every production grade
              is supplied with a
              Technical Data Sheet (TDS)
              containing bead size,
              exchange capacity,
              operating limits,
              moisture content,
              and complete specifications.
            </p>

          </details>

          <details>

            <summary>
              <h3>
                What is the minimum order quantity?
              </h3>
            </summary>

            <p>
              Our standard minimum order quantity
              is 25 Litres.
              We regularly supply
              25 L to bulk industrial quantities.
            </p>

          </details>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="cta" id="cta">

        <div className="wrap">

          <h2>
            Tell Us Your Requirement
          </h2>

          <p>
            Share your application,
            existing resin grade,
            and required quantity.
            Our technical experts will
            recommend the correct
            Toyota Chemical Resin,
            provide a Technical Data Sheet,
            and send a quotation.
          </p>

          <div className="btns">

            <Link
              className="btn btn-green"
              to="/contact"
            >
              Get a Quotation
            </Link>

            <Link
              className="btn btn-ghost"
              to="/resources"
            >
              Request a TDS
            </Link>

            <a
              className="btn btn-ghost"
              href="https://wa.me/919898701010"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Production;