import React from "react";
import "./Home.css"

const Home = () =>{
    return (

          <main id="main">

        {/* 1. HERO */}
        <section className="hero" style={{ padding: 0 }} id="hero">
          <div className="hero-img" role="img" aria-label="Ion exchange resin vessels inside an industrial demineralisation plant"></div>
          <div className="hero-fade"></div>
          <aside className="rail" aria-label="Quick actions">
            <a href="/contact"><b>Enquire</b>Now</a>
            <a href="/resources/tds-downloads"><b>Download</b>TDS / Brochure</a>
            <a href="https://wa.me/919898701010"><b>Technical</b>Support</a>
          </aside>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Since 1972</p>
              <h1>
                Leading Ion Exchange Resin Manufacturer in India
                <span className="accent">Purifying Water. Empowering Progress.</span>
              </h1>
              <p className="lede">
                Toyota Chemical Industries manufactures cation, anion and mixed bed resins at its own polymerisation plant in GIDC Vapi, Gujarat. As an ion exchange resin manufacturer in Vapi supplying plants nationwide, we deliver fully specified resin — from 25 litres upward — with the technical data sheet in your engineer's hands before you commit.
              </p>
              <div className="hero-cta">
                <a className="btn btn-navy" href="/products">Explore Products →</a>
                <a className="btn btn-ghost" href="/contact">Request a Quote →</a>
              </div>
            </div>
            <div className="trust">
              <div>50+ Years<span>of resin chemistry, since 1972</span></div>
              <div>ISO 9001 &amp; 14001<span>certified quality &amp; environment</span></div>
              <div>Own Plant, GIDC Vapi<span>direct from the manufacturer</span></div>
              <div>Fast Gujarat Supply<span>despatch in days, not weeks</span></div>
              <div>Expert Technical Support<span>engineers answer engineers</span></div>
            </div>
          </div>
        </section>

        {/* 2. WHO WE ARE */}
        <section className="tint" id="who-we-are">
          <div className="wrap">
            <p className="sec-eyebrow">Who We Are</p>
            <h2>An ion exchange resin manufacturer in Vapi, serving industry <span className="accent">across India</span></h2>
            <p className="sub">Toyota Chemical Industries Pvt. Ltd. commissioned its polymerisation facility in GIDC Vapi in 1972 and has stayed with one craft ever since: ion exchange. We copolymerise the bead, functionalise it, size it, test it and dispatch it — no repacking, no importing, no layer in between. Our marketing office is in Mumbai; the resin is made in Gujarat, by us.</p>
            <p className="sub">That is why an engineer calling about a channelling bed or a drop in capacity after regeneration speaks to the people who formulated the resin — and why a leading ion exchange resin manufacturer in India will still quote a 25-litre order and load it the same week.</p>
            <div className="about-grid">
              <div className="mv">
                <h3>Mission</h3>
                <p>To put consistent, fully specified ion exchange resin within reach of every plant we serve — including the small and mid-size units larger suppliers are not built to look after.</p>
              </div>
              <div className="mv">
                <h3>Vision</h3>
                <p>To be the ion exchange resin manufacturer in India that engineers, purchase teams and OEM partners call first — because the specification, the supply and the support hold up every time.</p>
              </div>
              <div className="mv">
                <h3>How We Work</h3>
                <p>Publish the specification. Share the data sheet. Answer the technical question honestly. A resin either matches your duty or it does not — and the numbers say which.</p>
              </div>
            </div>
            <div style={{ marginTop: 28 }}><a className="btn btn-navy" href="/about">Know More About Us →</a></div>
          </div>
        </section>

        {/* 3. PRODUCTS */}
        <section id="products">
          <div className="wrap">
            <div className="head-row">
              <div>
                <p className="sec-eyebrow">Our Products</p>
                <h2>Advanced Ion Exchange Resins</h2>
                <p className="sub">High-performance cation, anion and mixed bed resins engineered for consistent capacity, low pressure drop and long bed life. As a leading ion exchange resin manufacturer in India, we hold thirteen production grades — one plant, one quality system, one point of accountability.</p>
                <div className="hr"></div>
              </div>
              <a className="link" href="/products">View All Products →</a>
            </div>
            <div className="cards3">
              <article className="pcard">
                <img src="ION1.png" alt="Amber cation exchange resin beads manufactured in Vapi, Gujarat" />
                <span className="badge b-blue">+</span>
                <div className="body">
                  <h3>Cation Exchange Resins</h3>
                  <p>Strong and weak acid cation resins for softening, demineralisation, dealkalisation and heavy-metal removal — C 60, C 80, C 100 H, C 100 Na, C 100 MP and WC 50.</p>
                  <a className="link" href="/products/cation-exchange-resins">Learn More →</a>
                </div>
              </article>
              <article className="pcard">
                <img src="ION2.png" alt="White anion exchange resin beads for DM plant demineralisation" />
                <span className="badge b-green">–</span>
                <div className="body">
                  <h3>Anion Exchange Resins</h3>
                  <p>Type 1 and Type 2 strong base and weak base anion resins for DM plants, mixed beds and organic removal — A 400, A 400 MB, A 600 MP, A 410, A 610 MP and A 650 MP.</p>
                  <a className="link" href="/products/anion-exchange-resins">Learn More →</a>
                </div>
              </article>
              <article className="pcard">
                <img src="ION3.png" alt="Mixed bed resin combining cation and anion beads for ultrapure water" />
                <span className="badge b-teal">±</span>
                <div className="body">
                  <h3>Mixed Bed Resins</h3>
                  <p>MB 1151 — cation and anion resin in a single bed for polishing and ultrapure water duty, holding conductivity below 0.1 µS/cm.</p>
                  <a className="link" href="/products/mixed-bed-resins">Learn More →</a>
                </div>
              </article>
            </div>
            <p className="sub" style={{ marginTop: 26 }}>
              Also manufactured: <a href="/products/water-softener-resins">water softener resins</a> (C 60 and C 80) and <a href="/products/specialty-resins">specialty chelating and indicator resins</a>.
            </p>
          </div>
        </section>

        {/* 4. INDUSTRIES */}
        <section className="industries" id="industries">
          <div className="wrap">
            <p className="sec-eyebrow">Industries We Serve</p>
            <h2>Solutions for Every Industry</h2>
            <p className="sub" style={{ margin: '12px auto 0' }}>Wherever water is part of the process — steam generation, process water, product purification — our resins are already at work.</p>
            <div className="ind-row">
              <a className="ind" href="/applications/dm-plant-resin"><span className="ico">⚗️</span>DM Plants</a>
              <a className="ind" href="/applications/water-softener-resin"><span className="ico">💧</span>Water Softener</a>
              <a className="ind" href="/industries/pharmaceutical-water-treatment"><span className="ico">⚕️</span>Pharmaceuticals</a>
              <a className="ind" href="/industries/power-thermal-plants"><span className="ico">⚡</span>Power Plants</a>
              <a className="ind" href="/industries/food-beverage"><span className="ico">🥤</span>Food &amp; Beverage</a>
              <a className="ind" href="/industries/chemical-intermediates"><span className="ico">🧪</span>Chemical Industry</a>
              <a className="ind" href="/industries/paper-pulp"><span className="ico">📄</span>Paper &amp; Pulp</a>
              <a className="ind" href="/industries"><span className="ico">•••</span>And Many More</a>
            </div>
          </div>
        </section>

        {/* 5. WHY TOYOTA */}
        <section className="why" id="why-toyota">
          <div className="why-copy">
            <p className="sec-eyebrow">Why Choose Toyota?</p>
            <h2>Committed to Quality.<br />Driven by <span className="accent">Innovation.</span></h2>
            <p style={{ marginTop: 14 }}>Five decades of polymer chemistry, one certified quality system, and a plant we run ourselves. That combination is why buyers move to an independent ion exchange resin manufacturer in India — and why they stay.</p>
            <ul>
              <li><b>Advanced manufacturing facility</b> — polymerisation, functionalisation and sizing under one roof at GIDC Vapi.</li>
              <li><b>Strict quality control &amp; testing</b> — bead size distribution, total exchange capacity, moisture retention and mechanical stability checked batch by batch.</li>
              <li><b>Complete resin portfolio</b> — cation, anion, mixed bed, softener and specialty grades from a single source.</li>
              <li><b>Fast, reliable supply</b> — MOQ 25 litres, everyday supply from 25 to 3,000 litres, dispatched across Gujarat in days, with no wait on an import shipment.</li>
              <li><b>Expert technical support</b> — grade selection, commissioning and troubleshooting from the people who make the resin.</li>
            </ul>
            <div style={{ marginTop: 28 }}><a className="btn btn-green" href="/quality-certifications">Quality &amp; Certifications →</a></div>
          </div>
          {/* <div  className="why-media">
          
            {!playVideo ? (
    <>
      <img
        src="Video Project.png"
        alt="Water Quality"
        className="why-video"
      />

      <div
        className="play-overlay"
        onClick={() => setPlayVideo(true)}
      >
        <div className="play-content">
          <div className="play-dot">▶</div>
          <h3>Watch Our Story</h3>
        </div>
      </div>
    </>
  ) : (
    <video
      className="why-video"
      controls
      autoPlay
    >
      <source src="Video Project.mp4" type="video/mp4" />
    </video>
  )}
  
          </div> */}

          <div className="why-media">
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
</div>
        </section>

        {/* 6. TECHNICAL TRANSPARENCY */}
        <section id="technical-transparency">
          <div className="wrap">
            <p className="sec-eyebrow">Technical Transparency</p>
            <h2>The three numbers your engineer checks first</h2>
            <p className="sub">Every buyer asks the same questions before an order is placed. They are answered on the technical data sheet of every grade we manufacture — emailed, normally the same working day.</p>
            <h3 style={{ marginTop: 34 }}>What every Toyota technical data sheet states</h3>
            <div className="specs">
              <div className="spec"><h4>Bead size</h4><p>Particle size range and distribution, stated per grade — so you can match the bead you already run.</p></div>
              <div className="spec"><h4>Total exchange capacity</h4><p>Capacity in eq/L on the resin as supplied — the figure that decides run length between regenerations.</p></div>
              <div className="spec"><h4>Sieve analysis</h4><p>Uniformity coefficient and effective size, tested batch by batch, alongside matrix, functional group, ionic form and moisture retention.</p></div>
            </div>
            <div style={{ marginTop: 28 }}><a className="btn btn-navy" href="/resources/tds-downloads">Download a Technical Data Sheet →</a></div>
          </div>
        </section>

        {/* 7. SERVICE AREA */}
        <section className="tint" id="service-area">
          <div className="wrap">
            <p className="sec-eyebrow">Service Area</p>
            <h2>Ion exchange resin supplied across Gujarat — <span className="accent">in days, not weeks</span></h2>
            <p className="sub">As the ion exchange resin manufacturer in Vapi, our plant sits on the Vapi–Silvassa road, in the middle of India's densest industrial corridor. From there we reach the whole of Gujarat and the union territories quickly: resin can be collected from the factory the same day, or dispatched to your plant within days of a confirmed order — because it is already made, tested and in stock, not waiting on an import.</p>
            <div className="areas">
              <div className="area">
                <h3>Vapi</h3>
                <p>Our plant is in GIDC Vapi. Resin for DM plants, softeners and polishers across the estate — collected the same day or delivered to your gate.</p>
                <a className="link g" href="/ion-exchange-resin-manufacturer-vapi">Resin manufacturer in Vapi →</a>
              </div>
              <div className="area">
                <h3>Valsad</h3>
                <p>Supply across Valsad district, including the units outside the GIDC estates that larger suppliers overlook.</p>
                <a className="link g" href="/ion-exchange-resin-supplier-valsad">Resin supplier in Valsad →</a>
              </div>
              <div className="area">
                <h3>Surat</h3>
                <p>Textile, dye, chemical and process plants across Surat, Sachin, Pandesara and Hazira — a short run up the highway from Vapi.</p>
                <a className="link g" href="/ion-exchange-resin-supplier-surat">Resin supplier in Surat →</a>
              </div>
              <div className="area">
                <h3>Daman</h3>
                <p>Small and mid-size plants across the Daman industrial estates, in the 25–3,000 litre lots they actually order.</p>
                <a className="link g" href="/ion-exchange-resin-supplier-daman">Resin supplier in Daman →</a>
              </div>
              <div className="area">
                <h3>Silvassa</h3>
                <p>Direct supply into Silvassa's industrial estates — minutes from our plant on the Vapi–Silvassa road.</p>
                <a className="link g" href="/ion-exchange-resin-supplier-silvassa">Resin supplier in Silvassa →</a>
              </div>
              <div className="area wide">
                <h3>All Gujarat &amp; across India</h3>
                <p>Ankleshwar, Bharuch, Ahmedabad, Vadodara, Rajkot and the rest of Gujarat — plus industrial customers nationwide, served from the Vapi factory and the Mumbai marketing office.</p>
                <a className="link" href="/contact">Check supply to your location →</a>
              </div>
            </div>
          </div>
        </section>

        {/* 8. OEM / DEALER */}
        <section id="oem-partners">
          <div className="wrap">
            <div className="oem-box">
              <div>
                <p className="sec-eyebrow">OEM, Dealer &amp; DM Plant Fabricator Partners</p>
                <h2>Your customer stays your customer</h2>
                <p className="sub" style={{ marginTop: 14 }}>If you build, service or supply water treatment systems, the relationship is your asset — and you should not have to risk it to get a better resin. Our commitment to partners is written down and simple: we supply through you, never around you. No approach to your end customer, no quoting behind you, and technical backing in front of your client whenever you need it.</p>
              </div>
              <div>
                <a className="btn btn-green" href="/oem-dealer-partners">Read the Partner Commitment →</a>
                <a className="btn btn-ghost" style={{ marginTop: 12 }} href="/contact">Talk to Us as a Partner →</a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. KNOWLEDGE HUB */}
        <section className="tint" id="knowledge-hub">
          <div className="wrap">
            <div className="head-row">
              <div>
                <p className="sec-eyebrow">Knowledge Hub</p>
                <h2>Technical guidance from our resin team</h2>
                <p className="sub">Engineer-first writing on selection, regeneration and troubleshooting — the questions we are asked on the phone every week.</p>
                <div className="hr"></div>
              </div>
              <a className="link" href="/blog">View All Articles →</a>
            </div>
            <div className="blog-cards">
              <article className="bcard">
                <span className="tag">Fundamentals</span>
                <h3>What Is Ion Exchange? A Practical Guide for Plant Teams</h3>
                <p>How the resin actually works, what the cation and anion beds are doing, and why capacity fades — without the textbook detour.</p>
                <a className="link" href="/blog/what-is-ion-exchange">Read the guide →</a>
              </article>
              <article className="bcard">
                <span className="tag">Troubleshooting</span>
                <h3>Why Your Water Softener Stopped Removing Hardness</h3>
                <p>Fouling, channelling, short-cycling or simply exhausted resin? Diagnose the cause before you replace a full bed unnecessarily.</p>
                <a className="link" href="/blog/water-softener-not-removing-hardness">Read the guide →</a>
              </article>
              <article className="bcard">
                <span className="tag">Selection</span>
                <h3>How to Select the Right Cation Resin for Your DM Plant</h3>
                <p>Matching matrix, crosslinking, bead size and total exchange capacity to your feed water — and to the anion resin downstream.</p>
                <a className="link" href="/blog/how-to-select-cation-resin-dm-plant">Read the guide →</a>
              </article>
            </div>
          </div>
        </section>

        {/* 10. CTA */}
        <section className="cta" id="enquire">
          <div className="wrap">
            <h2>Tell us what is in your vessel today</h2>
            <p>Send your current grade, vessel volume and water analysis. We will confirm the matching Toyota grade, send the technical data sheet and quote — usually the same working day. Talk to a leading ion exchange resin manufacturer in India, direct from the plant that makes it.</p>
            <div className="hero-cta">
              <a className="btn btn-green" href="/contact">Get a Quotation</a>
              <a className="btn btn-ghost" href="https://wa.me/919898701010">WhatsApp Us</a>
              <a className="btn btn-ghost" href="tel:+912602432021">Call the Factory</a>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section className="faq" id="faq">
          <div className="wrap">
            <p className="sec-eyebrow">FAQ</p>
            <h2>Questions buyers ask before the first order</h2>

            <details open>
              <summary><h3>What types of ion exchange resin does Toyota Chemical Industries manufacture?</h3></summary>
              <p>As an ion exchange resin manufacturer in Vapi, Gujarat, we produce strong and weak acid cation resins, Type 1 and Type 2 strong base and weak base anion resins, mixed bed resin and softener-grade resin — thirteen production grades in all, plus specialty chelating and indicator resins. Every grade is polymerised and tested at our own plant.</p>
            </details>

            <details>
              <summary><h3>Can I get bead size, total exchange capacity and sieve analysis before I order?</h3></summary>
              <p>Yes. Those three figures — with matrix, functional group, ionic form, moisture retention and operating limits — appear on the technical data sheet for every grade. Request the TDS for the grade you are considering and it is emailed to you, normally the same working day.</p>
            </details>

            <details>
              <summary><h3>Is your resin equivalent to the resin already running in my plant?</h3></summary>
              <p>Equivalence is a specification question, not a branding one. Compare resin type, matrix, functional group, ionic form, bead size range and total exchange capacity against our data sheet. For most demineralisation, softening and mixed bed duties a Toyota grade matches directly — send your current specification and operating conditions and our technical team will confirm the correct grade in writing.</p>
            </details>

            <details>
              <summary><h3>How quickly can resin be delivered in Gujarat?</h3></summary>
              <p>Stock grades can be collected from our GIDC Vapi factory the same day and are typically dispatched to plants in Vapi, Valsad, Surat, Daman, Silvassa and the wider Gujarat belt within days of a confirmed order. Because the resin is manufactured here, you are not waiting on an import shipment or a distributor's stock.</p>
            </details>

            <details>
              <summary><h3>What is the minimum order quantity, and where do you supply?</h3></summary>
              <p>Minimum order quantity is 25 litres. We supply industrial customers across India from our Vapi factory and Mumbai marketing office, with everyday local orders running from 25 to 3,000 litres — delivered to plant or collected from the factory.</p>
            </details>

            <details>
              <summary><h3>Do you supply OEMs, dealers and DM plant fabricators?</h3></summary>
              <p>Yes — through them, never around them. Partners keep their customer relationship: we do not approach your end customer directly, and we support you technically in front of your client. The partner page sets out the commitment in full.</p>
            </details>

            <details>
              <summary><h3>How quickly can I get a quotation?</h3></summary>
              <p>Send the grade or current specification, the quantity and your location by phone, WhatsApp or the enquiry form. Most enquiries are quoted the same working day, with the technical data sheet attached so your engineer can check the resin before you commit.</p>
            </details>
          </div>
        </section>

      </main>

    );

}
export default Home;