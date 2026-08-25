import React from "react";
import "./Quality.css";

const Quality = () => {
  return (
    <main id="main">

      {/* ================= HERO ================= */}

      <section className="hero" id="hero">
        <div
          className="hero-imgQu"
          role="img"
          aria-label="Quality control laboratory testing ion exchange resin at GIDC Vapi"
        ></div>

        <div className="hero-fade"></div>

        <div className="wrap hero-inner">

          <p className="crumb">
            <a href="/">Home</a> ›{" "}
            <a href="/about">About Us</a> › Quality &amp; Certifications
          </p>

          <div className="hero-copy">

            <p className="eyebrow">
              Quality &amp; Certifications
            </p>

            <h1>
              An ISO Certified Ion Exchange Resin Manufacturer
              <span className="accent">
                Certificates, scope and test methods — published.
              </span>
            </h1>

            <p className="lede">
              Two independent certifications, both scoped specifically to the
              manufacture of ion exchange resins at our Vapi plant. Below you
              will find the certificate numbers, the issuing body, the validity
              dates and exactly what we test on every batch before it leaves
              the factory.
            </p>

            <div className="hero-cta">
              <a className="btn btn-navy" href="#certificates">
                View the Certificates →
              </a>

              <a
                className="btn btn-ghost"
                href="/resources/tds-downloads"
              >
                Download a TDS →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CERTIFICATES ================= */}

      <section id="certificates">

        <div className="wrap">

          <p className="sec-eyebrow">
            The Certificates
          </p>

          <h2>
            Independently assessed, and scoped to what we actually make
          </h2>

          <p className="sub">
            Both certifications were issued by TQV Private Limited following
            independent assessment. Anyone can claim a standard; these can be
            checked. The certificate numbers are below, and the certificates
            themselves are on this page.
          </p>

          <div className="certs">

            {/* ISO 9001 */}

            <article className="cert">

              <div className="img">
                <img
                  src="certificated1.png"
                  alt="ISO 9001 Certificate"
                />
              </div>

              <div className="body">

                <span className="badge">
                  Quality Management
                </span>

                <h3>ISO 9001:2015</h3>

                <p
                  style={{
                    fontSize: ".94rem",
                    color: "var(--muted)",
                  }}
                >
                  The quality management system governing how resin is made,
                  tested, documented and released.
                </p>

                <table className="dl">
                  <tbody>

                    <tr>
                      <th>Certificate No.</th>
                      <td>251010512040</td>
                    </tr>

                    <tr>
                      <th>Issued by</th>
                      <td>TQV Private Limited</td>
                    </tr>

                    <tr>
                      <th>Original registration</th>
                      <td>12 May 2025</td>
                    </tr>

                    <tr>
                      <th>Valid until</th>
                      <td>11 May 2028</td>
                    </tr>

                    <tr>
                      <th>Surveillance audits</th>
                      <td>May 2026 · May 2027</td>
                    </tr>

                    <tr>
                      <th>Certified site</th>
                      <td>
                        Plot No.100, Vapi–Silvassa Road,
                        GIDC Vapi 396195
                      </td>
                    </tr>

                  </tbody>
                </table>

                <a
                  className="link"
                  href="/contact?request=iso-9001-certificate"
                >
                  Request the ISO 9001 Certificate (PDF) →
                </a>

              </div>

            </article>

            {/* ISO 14001 */}

            <article className="cert">

              <div className="img">
                <img
                  src="certificated2.png"
                  alt="ISO 14001 Certificate"
                />
              </div>

              <div className="body">

                <span className="badge">
                  Environmental Management
                </span>

                <h3>ISO 14001:2015</h3>

                <p
                  style={{
                    fontSize: ".94rem",
                    color: "var(--muted)",
                  }}
                >
                  The environmental management system governing effluent,
                  emissions and waste at the same plant.
                </p>

                <table className="dl">
                  <tbody>

                    <tr>
                      <th>Certificate No.</th>
                      <td>251010512041</td>
                    </tr>

                    <tr>
                      <th>Issued by</th>
                      <td>TQV Private Limited</td>
                    </tr>

                    <tr>
                      <th>Original registration</th>
                      <td>12 May 2025</td>
                    </tr>

                    <tr>
                      <th>Valid until</th>
                      <td>11 May 2028</td>
                    </tr>

                    <tr>
                      <th>Surveillance audits</th>
                      <td>May 2026 · May 2027</td>
                    </tr>

                    <tr>
                      <th>Certified site</th>
                      <td>
                        Plot No.100, Vapi–Silvassa Road,
                        GIDC Vapi 396195
                      </td>
                    </tr>

                  </tbody>
                </table>

                <a
                  className="link"
                  href="/contact?request=iso-14001-certificate"
                >
                  Request the ISO 14001 Certificate (PDF) →
                </a>

              </div>

            </article>

          </div>
                    {/* ================= VERIFY CERTIFICATES ================= */}

          <div className="verify">
            <h3>How to verify these certificates</h3>

            <p>
              The images on this page are watermarked, web-resolution copies
              with the signature withheld—a deliberate safeguard against misuse
              of our certification. Verification does not depend on the image,
              and never should:
            </p>

            <ul className="bul">
              <li>
                <b>Check the number with the issuing body.</b> TQV Private
                Limited maintains a current-validity check for certificates
                <b>251010512040</b> (ISO 9001:2015) and
                <b>251010512041</b> (ISO 14001:2015).
              </li>

              <li>
                <b>Ask us for the original.</b> The signed PDF is issued on
                request to buyers, OEM partners, consultants and auditors.
                Normally the same working day.
                <a href="/contact?request=iso-certificates">
                  {" "}
                  Request the certificates →
                </a>
              </li>

              <li>
                <b>Visit the plant.</b> The certified site is Plot No.100,
                GIDC Vapi. Supplier audits and factory visits are welcome.
              </li>
            </ul>
          </div>

          {/* ================= SCOPE ================= */}

          <div className="scope">

            <h3>Read the scope carefully — it matters</h3>

            <p>
              Many certificates are issued to a company for something other
              than the product you are buying. Ours are not.
            </p>

            <p>
              Both certificates state the certified activities in these words:
            </p>

            <p className="quote">
              "Manufacturing of ion exchange resins, cation exchange resins,
              anion exchange resins and water treatment chemicals."
            </p>

            <p style={{ marginTop: "16px" }}>
              In other words, the certified scope <em>is</em> the resin you
              would be ordering—cation, anion, mixed bed and softener grades,
              manufactured at our Vapi plant.
            </p>

          </div>

        </div>
      </section>

      {/* ================= BATCH TESTING ================= */}

      <section className="tint" id="testing">

        <div className="wrap">

          <p className="sec-eyebrow">
            Batch Testing
          </p>

          <h2>
            What we test on every batch — and what each test protects
          </h2>

          <p className="sub">
            The quality system exists to produce one outcome:
            the tenth consignment behaves like the first.
          </p>

          <table className="qc">

            <thead>
              <tr>
                <th>Test</th>
                <th>What it measures</th>
                <th>What it protects in your plant</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Bead size distribution</td>
                <td>Particle size range and the fine fraction</td>
                <td>
                  Predictable pressure drop, no fines carryover,
                  no bed compaction.
                </td>
              </tr>

              <tr>
                <td>Total exchange capacity</td>
                <td>Capacity in eq/L on the resin as supplied</td>
                <td>
                  Expected run length between regenerations and
                  no early breakthrough.
                </td>
              </tr>

              <tr>
                <td>Sieve analysis</td>
                <td>Uniformity coefficient and effective size</td>
                <td>
                  Even flow distribution and reduced channelling.
                </td>
              </tr>

              <tr>
                <td>Moisture retention</td>
                <td>Water held in the bead structure</td>
                <td>
                  Correct bead structure and exchange kinetics.
                </td>
              </tr>

              <tr>
                <td>Mechanical stability</td>
                <td>Resistance to attrition and osmotic shock</td>
                <td>
                  Longer bead life through repeated regeneration cycles.
                </td>
              </tr>

              <tr>
                <td>Ionic form &amp; conversion</td>
                <td>
                  The form supplied (H⁺, Na⁺, Cl⁻, OH⁻)
                </td>
                <td>
                  Correct performance from the first service run.
                </td>
              </tr>

            </tbody>

          </table>

          <a
            className="link"
            href="/resources/tds-downloads"
          >
            See these values on a Technical Data Sheet →
          </a>

        </div>

      </section>
            {/* ================= ISO 9001 CONTROLS ================= */}

      <section id="what-iso-controls">
        <div className="wrap">

          <p className="sec-eyebrow">
            Behind the Standard
          </p>

          <h2>
            What ISO 9001:2015 actually controls here
          </h2>

          <p className="sub">
            A certificate on a wall proves nothing on its own. What matters is
            the system behind it. For an ion exchange resin manufacturer, that
            system is what ensures every batch performs consistently.
          </p>

          <div className="grid3">

            <div className="card">
              <h4>Documented process control</h4>
              <p>
                Polymerisation, functionalisation and sizing follow written,
                controlled procedures. Reactor conditions remain consistent,
                ensuring the same bead strength and crosslinking every time.
              </p>
            </div>

            <div className="card">
              <h4>Batch testing and release</h4>
              <p>
                No resin batch leaves the factory until bead size, exchange
                capacity, sieve analysis and moisture content have been tested
                and approved.
              </p>
            </div>

            <div className="card">
              <h4>Traceability</h4>
              <p>
                Every shipment is linked back to its manufacturing batch and
                laboratory records, allowing complete traceability whenever
                required.
              </p>
            </div>

            <div className="card">
              <h4>Corrective action</h4>
              <p>
                If any issue is identified, corrective and preventive actions
                are implemented immediately to prevent recurrence and improve
                manufacturing quality.
              </p>
            </div>

            <div className="card">
              <h4>Supplier and material control</h4>
              <p>
                Incoming raw materials are inspected and approved before
                production begins because consistent resin quality starts with
                consistent raw materials.
              </p>
            </div>

            <div className="card">
              <h4>Independent surveillance</h4>
              <p>
                TQV performs surveillance audits every year to verify continued
                compliance with ISO 9001:2015 requirements.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= ISO 14001 ================= */}

      <section className="tint" id="environment">

        <div className="wrap">

          <p className="sec-eyebrow">
            Environmental Management
          </p>

          <h2>
            ISO 14001:2015 — and why a buyer should care
          </h2>

          <div className="grid2">

            <div className="box">

              <h4>What it governs</h4>

              <p>
                ISO 14001 controls how our Vapi manufacturing facility manages
                effluent, emissions, waste disposal, energy consumption and
                environmental responsibilities through documented procedures
                and independent audits.
              </p>

            </div>

            <div className="box">

              <h4>Why it matters commercially</h4>

              <p>
                Pharmaceutical, food processing, power generation and other
                regulated industries increasingly require suppliers to maintain
                environmental management certification. Our ISO 14001
                certification helps simplify supplier approval.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= QUALITY POLICY ================= */}

      <section id="policy">

        <div className="wrap">

          <p className="sec-eyebrow">
            How We Work
          </p>

          <h2>
            Our quality commitment, in plain terms
          </h2>

          <ul className="bul">

            <li>
              <strong>We publish the specification and meet it.</strong>
              Every specification shown on the Technical Data Sheet is tested
              before dispatch.
            </li>

            <li>
              <strong>Every batch is laboratory tested.</strong>
              Bead size, exchange capacity, sieve analysis, moisture retention
              and mechanical stability are verified before release.
            </li>

            <li>
              <strong>The Technical Data Sheet is available to every buyer.</strong>
              Request a TDS for any resin grade and we normally provide it on
              the same working day.
            </li>

            <li>
              <strong>We recommend the correct resin.</strong>
              If a different grade is technically better for your application,
              we will recommend it rather than supplying an unsuitable product.
            </li>

            <li>
              <strong>Every batch is traceable.</strong>
              Manufacturing records are maintained so any future technical
              question can be answered with documented data.
            </li>

          </ul>

          <p style={{ marginTop: "20px" }}>
            This is what an ISO-certified ion exchange resin manufacturer
            should mean in practice—and why the engineers who manufacture the
            resin are the same people who support it.
          </p>

        </div>

      </section>
            {/* ================= FAQ ================= */}

      <section className="faq tint" id="faq">
        <div className="wrap">

          <p className="sec-eyebrow">
            FAQ
          </p>

          <h2>
            Questions about our certifications
          </h2>

          <details open>
            <summary>
              <h3>
                Which certifications does Toyota Chemical Industries hold?
              </h3>
            </summary>

            <p>
              We are certified to <strong>ISO 9001:2015</strong> for Quality
              Management and <strong>ISO 14001:2015</strong> for Environmental
              Management. Both certifications apply to our manufacturing
              facility at GIDC Vapi.
            </p>
          </details>

          <details>
            <summary>
              <h3>What is the certified scope?</h3>
            </summary>

            <p>
              The certified scope includes manufacturing of ion exchange
              resins, cation exchange resins, anion exchange resins and water
              treatment chemicals manufactured at our Vapi facility.
            </p>
          </details>

          <details>
            <summary>
              <h3>Can I verify the certificates?</h3>
            </summary>

            <p>
              Yes. You can verify the certificate numbers with the issuing
              body, TQV Private Limited. Signed PDF copies are also available
              on request.
            </p>
          </details>

          <details>
            <summary>
              <h3>What tests are performed on every batch?</h3>
            </summary>

            <p>
              Every production batch is tested for bead size distribution,
              total exchange capacity, sieve analysis, moisture retention,
              mechanical stability and ionic form before dispatch.
            </p>
          </details>

          <details>
            <summary>
              <h3>Do you provide Technical Data Sheets?</h3>
            </summary>

            <p>
              Yes. Technical Data Sheets include bead size, exchange capacity,
              sieve analysis, matrix, functional group, ionic form, moisture
              retention and operating limits for every resin grade.
            </p>
          </details>

          <details>
            <summary>
              <h3>Can we visit your manufacturing facility?</h3>
            </summary>

            <p>
              Yes. OEM partners, consultants and industrial buyers are welcome
              to visit our GIDC Vapi manufacturing facility after scheduling
              an appointment.
            </p>
          </details>

        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="cta" id="cta">

        <div className="wrap">

          <h2>
            Check the certificate. Then check the resin.
          </h2>

          <p>
            Send us the grade you currently use and we'll recommend the
            matching Toyota Chemical Industries resin along with its Technical
            Data Sheet and quotation.
          </p>

          <div className="btns">

            <a
              className="btn btn-green"
              href="/contact"
            >
              Get a Quotation
            </a>

            <a
              className="btn btn-ghost"
              href="/contact?request=iso-certificates"
            >
              Request Certificates
            </a>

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

export default Quality;