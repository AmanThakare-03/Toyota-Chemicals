import React from "react";
import { Link } from "react-router-dom";
import "./Applications.css";

const Applications = () => {
  return (
    <main id="main">

      {/* ================= HERO ================= */}
      <section className="hero" id="hero">
        <div
          className="hero-imgapp"
          role="img"
          aria-label="Industrial water treatment plant using ion exchange resin"
        ></div>

        <div className="hero-fade"></div>

        <div className="wrap hero-inner">

          <p className="crumb">
            <Link to="/">Home</Link> › Applications
          </p>

          <div className="hero-copy">

            <p className="eyebrow">
              Applications
            </p>

            <h1>
              Ion Exchange Resin Applications
              <span className="accent">
                Start from the process, not the part number.
              </span>
            </h1>

            <p className="lede">
              Most engineers do not arrive knowing they need a Type 1 strong
              base anion resin. They arrive knowing their DM water is out of
              spec, or the softener has stopped working, or the boiler is
              scaling.

              Start here: find the duty, understand what is going wrong,
              and the grade takes care of itself.
            </p>

            <div className="hero-cta">

              <a
                className="btn btn-navy"
                href="#applications"
              >
                Find your application →
              </a>

              <Link
                className="btn btn-ghost"
                to="/contact"
              >
                Ask our technical team →
              </Link>

            </div>

          </div>

          {/* Trust Box */}

          <div className="trust">

            <div>
              6 Core Applications
              <span>
                from softening to ZLD
              </span>
            </div>

            <div>
              13 Production Grades
              <span>
                one supplier for the whole plant
              </span>
            </div>

            <div>
              Made in GIDC Vapi
              <span>
                since 1972, ISO certified
              </span>
            </div>

            <div>
              Technical Support
              <span>
                engineers answer engineers
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* ================= SYMPTOM ROUTER ================= */}

      <section id="symptom">

        <div className="wrap">

          <p className="sec-eyebrow">
            Diagnose First
          </p>

          <h2>
            What is your plant actually doing wrong?
          </h2>

          <p className="sub">
            This is the fastest route in. Find the symptom, and it names the
            application — and the application names the resin.
          </p>

          <div className="tblwrap">

            <table className="tbl">

              <thead>

                <tr>
                  <th>The symptom</th>
                  <th>The duty</th>
                  <th>Usually the grade</th>
                </tr>

              </thead>

              <tbody>

                <tr>
                  <td>
                    Scale in the boiler, cooling circuit or process lines
                  </td>

                  <td>
                    <Link to="/applications/water-softener-resin">
                      Water Softening
                    </Link>
                  </td>

                  <td>
                    C 60, or C 80 for hot / hard / chlorinated feed
                  </td>
                </tr>

                <tr>

                  <td>
                    Conductivity too high; process needs demineralised water
                  </td>

                  <td>
                    <Link to="/applications/dm-plant-resin">
                      DM Plant / Demineralisation
                    </Link>
                  </td>

                  <td>
                    C 100 H + A 400
                  </td>

                </tr>

                <tr>

                  <td>
                    DM water is demineralised, but still not pure enough
                  </td>

                  <td>
                    <Link to="/applications/mixed-bed-condensate-polishing">
                      Mixed Bed Polishing
                    </Link>
                  </td>

                  <td>
                    MB 1151
                  </td>

                </tr>

                <tr>

                  <td>
                    Condensate is being dumped instead of returned
                  </td>

                  <td>
                    <Link to="/applications/mixed-bed-condensate-polishing">
                      Condensate Polishing
                    </Link>
                  </td>

                  <td>
                    MB 1151
                  </td>

                </tr>

                <tr>

                  <td>
                    Boiler carryover, foaming or high blowdown
                  </td>

                  <td>
                    <Link to="/applications/boiler-feed-water-treatment">
                      Boiler Feed Water Treatment
                    </Link>
                  </td>

                  <td>
                    Depends on pressure — softening,
                    dealkalisation or full DM
                  </td>

                </tr>

                <tr>

                  <td>
                    Alkalinity high; acid dosing is expensive
                  </td>

                  <td>
                    <Link to="/applications/dealkalisation-resin">
                      Dealkalisation
                    </Link>
                  </td>

                  <td>
                    WC 50
                  </td>

                </tr>

                <tr>

                  <td>
                    A metal must come out before discharge or reuse
                  </td>

                  <td>
                    <Link to="/applications/etp-wastewater-treatment">
                      ETP / Wastewater & ZLD
                    </Link>
                  </td>

                  <td>
                    C 100 MP, or a chelating resin
                  </td>

                </tr>

                <tr>

                  <td>
                    Silica climbing at the DM plant outlet
                  </td>

                  <td>
                    <Link to="/applications/dm-plant-resin">
                      DM Plant — Anion Bed
                    </Link>
                  </td>

                  <td>
                    A 400, or A 600 MP
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </section>
            {/* ================= APPLICATIONS ================= */}

      <section className="tint" id="applications">
        <div className="wrap">

          <p className="sec-eyebrow">
            The Six Duties
          </p>

          <h2>
            Where ion exchange resin earns its place
          </h2>

          <p className="sub">
            Each page below explains the process problem, how ion exchange
            solves it, which Toyota grades go into the vessel, and the
            operating and troubleshooting detail an engineer actually needs.
          </p>

          <div className="grades">

            {/* DM Plant */}

            <article className="g">

              <div className="code">
                DM Plant / Demineralisation
              </div>

              <div className="type">
                Cation + Anion, in series
              </div>

              <p>
                Removing essentially all dissolved salts. A strong acid
                cation bed converts salts to acids while a strong base
                anion bed removes them. It is the workhorse of process
                water, boiler feed and high purity water systems.
              </p>

              <Link
                className="link"
                to="/applications/dm-plant-resin"
              >
                DM Plant Resin Guide →
              </Link>

            </article>

            {/* Water Softening */}

            <article className="g">

              <div className="code">
                Water Softening
              </div>

              <div className="type">
                Strong Acid Cation (Na Form)
              </div>

              <p>
                Removes calcium and magnesium hardness before they can
                create scale. One of the most common industrial water
                treatment applications.
              </p>

              <Link
                className="link"
                to="/applications/water-softener-resin"
              >
                Water Softener Resin Guide →
              </Link>

            </article>

            {/* Mixed Bed */}

            <article className="g">

              <div className="code">
                Mixed Bed & Condensate Polishing
              </div>

              <div className="type">
                Mixed Cation & Anion Resin
              </div>

              <p>
                Used where DM water is not pure enough.
                Mixed bed units polish treated water and
                maintain extremely low conductivity.
              </p>

              <Link
                className="link"
                to="/applications/mixed-bed-condensate-polishing"
              >
                Mixed Bed Guide →
              </Link>

            </article>

            {/* Boiler */}

            <article className="g">

              <div className="code">
                Boiler Feed Water Treatment
              </div>

              <div className="type">
                Softening / DM / Dealkalisation
              </div>

              <p>
                The required treatment depends upon boiler pressure.
                Correct resin selection protects equipment from
                scaling, corrosion and excessive blowdown.
              </p>

              <Link
                className="link"
                to="/applications/boiler-feed-water-treatment"
              >
                Boiler Feed Guide →
              </Link>

            </article>

            {/* ETP */}

            <article className="g">

              <div className="code">
                ETP / Wastewater & ZLD
              </div>

              <div className="type">
                Macroporous & Chelating Resins
              </div>

              <p>
                Removes heavy metals and contaminants before
                wastewater discharge or recycling.
                Widely used in ZLD plants.
              </p>

              <Link
                className="link"
                to="/applications/etp-wastewater-treatment"
              >
                Wastewater Guide →
              </Link>

            </article>

            {/* Dealkalisation */}

            <article className="g">

              <div className="code">
                Dealkalisation
              </div>

              <div className="type">
                Weak Acid Cation Resin
              </div>

              <p>
                Reduces alkalinity to improve boiler efficiency,
                reduce acid consumption and minimize blowdown.
              </p>

              <Link
                className="link"
                to="/applications/dealkalisation-resin"
              >
                Dealkalisation Guide →
              </Link>

            </article>

          </div>

        </div>

      </section>
            {/* ================= BY INDUSTRY ================= */}

      <section id="by-industry">
        <div className="wrap">

          <p className="sec-eyebrow">
            Another Way In
          </p>

          <h2>
            Or start from your industry
          </h2>

          <p className="sub">
            The same water treatment duties appear differently depending on
            your industry. Select your sector to find the right application
            and resin grade.
          </p>

          <div className="cards3">

            {/* Process Industries */}

            <div className="card">

              <h4>Process-Led Industries</h4>

              <p>
                <Link to="/industries/pharmaceutical-water-treatment">
                  Pharmaceutical
                </Link>
                ,{" "}
                <Link to="/industries/food-beverage">
                  Food & Beverage
                </Link>
                {" "}and{" "}
                <Link to="/industries/sugar-processing">
                  Sugar Processing
                </Link>
                .
              </p>

              <p>
                High-purity water is critical because it directly affects
                product quality and regulatory compliance.
              </p>

            </div>

            {/* Steam Industries */}

            <div className="card">

              <h4>Steam-Led Industries</h4>

              <p>
                <Link to="/industries/power-thermal-plants">
                  Power Plants
                </Link>
                ,{" "}
                <Link to="/industries/textile-dye">
                  Textile & Dye
                </Link>
                {" "}and{" "}
                <Link to="/industries/paper-pulp">
                  Paper & Pulp
                </Link>
                .
              </p>

              <p>
                Water treatment protects boilers from scale, corrosion,
                carryover and excessive fuel consumption.
              </p>

            </div>

            {/* Wastewater */}

            <div className="card">

              <h4>Effluent & Recycling</h4>

              <p>
                <Link to="/industries/chemical-intermediates">
                  Chemical Industries
                </Link>
                {" "}and Zero Liquid Discharge (ZLD) plants.
              </p>

              <p>
                Selective ion exchange resins remove metals and contaminants
                before reuse or discharge.
              </p>

            </div>

          </div>

          <Link className="link" to="/industries">
            See All Industries →
          </Link>

        </div>
      </section>

      {/* ================= WHY TOYOTA ================= */}

      <section className="tint" id="why-toyota">

        <div className="wrap">

          <p className="sec-eyebrow">
            Why Toyota Chemical Industries
          </p>

          <h2>
            Application advice from the people who manufacture the resin
          </h2>

          <div className="split">

            <div className="box">

              <h4>
                We recommend the correct solution—not unnecessary resin
              </h4>

              <p>
                Early hardness leakage, silica breakthrough or low operating
                capacity often comes from regeneration or operating issues
                rather than exhausted resin.

                Our technical team diagnoses the process before suggesting a
                replacement, helping customers reduce maintenance costs and
                improve plant performance.
              </p>

            </div>

            <div className="box">

              <h4>
                Local manufacturing with technical support
              </h4>

              <p>
                All Toyota ion exchange resins are manufactured at our
                GIDC Vapi facility.

                Our engineers can visit customer sites across Gujarat and
                provide commissioning assistance, troubleshooting and resin
                selection support whenever required.
              </p>

            </div>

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
            Ion Exchange Resin Applications — Common Questions
          </h2>

          <details open>
            <summary>
              <h3>
                What are the main applications of ion exchange resin?
              </h3>
            </summary>

            <p>
              Ion exchange resins are widely used in industrial water
              treatment for water softening, demineralisation (DM plants),
              mixed bed polishing, condensate polishing, boiler feed water,
              dealkalisation, wastewater treatment (ETP), and Zero Liquid
              Discharge (ZLD) systems.
            </p>
          </details>

          <details>
            <summary>
              <h3>
                Which resin should I choose?
              </h3>
            </summary>

            <p>
              Resin selection depends on the application. Softening uses
              Strong Acid Cation resin, DM plants require both Strong Acid
              Cation and Strong Base Anion resins, Mixed Bed units use
              mixed resins, while wastewater treatment often requires
              macroporous or chelating resins.
            </p>
          </details>

          <details>
            <summary>
              <h3>
                What is the difference between Softening and
                Demineralisation?
              </h3>
            </summary>

            <p>
              Water softening removes calcium and magnesium hardness only.
              Demineralisation removes nearly all dissolved ions, producing
              very low conductivity water required for high-pressure
              boilers and process industries.
            </p>
          </details>

          <details>
            <summary>
              <h3>
                Can one resin be used for every application?
              </h3>
            </summary>

            <p>
              No. Different applications require different resin
              structures, ionic forms and operating characteristics.
              Selecting the correct grade is essential for optimum plant
              performance.
            </p>
          </details>

          <details>
            <summary>
              <h3>
                Do you provide technical support?
              </h3>
            </summary>

            <p>
              Yes. Our engineers assist with resin selection, plant
              troubleshooting, commissioning support and performance
              optimization.
            </p>
          </details>

        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="cta" id="cta">

        <div className="wrap">

          <h2>
            Tell us your application, not just the resin grade.
          </h2>

          <p>
            Send us your feed water analysis, process details and required
            water quality. Our technical team will recommend the correct
            resin and provide a quotation.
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
              to="/products"
            >
              View All Products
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

export default Applications;