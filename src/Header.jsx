// import React, { useState } from "react";
// import { Link, Routes, Route } from "react-router-dom";

// import logo from "./assets/toyota logo.png";

// import Home from "./Home";
// import AboutUs from "./AboutUs";
// import Production from "./Production";
// import Applications from "./Applications"
// import Industries from "./Industries";
// import Resources from "./Resources";
// import ContactUs from "./ContactUs";

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <>
//       <nav className="bg-white shadow-md">
//         <div className="flex justify-between items-center px-6 py-4">

//           {/* Logo */}
//           <div className="flex items-center">
//             <img src={logo} alt="Toyota Logo" className="w-32" />
//           </div>

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex gap-6 text-lg font-semibold">
//             <li><Link to="/" >Home</Link></li>
//             <li><Link to="/AboutUs" >About Us</Link></li>
//             <li><Link to="/Production" >Production</Link></li>
//             <li><Link to="/Applications" >Applications</Link></li>
//             <li><Link to="/Industries" >Industries</Link></li>
//             <li><Link to="/Resources" >Resources</Link></li>
//             <li><Link to="/ContactUs" >Contact Us</Link></li>
//           </ul>

//           {/* Desktop Button */}
//           <div className="hidden md:block">
//             <button className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700">
//               Get In Touch
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-3xl"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             ☰
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {menuOpen && (
//           <div className="md:hidden bg-white shadow-lg">
//             <ul className="flex flex-col text-center font-semibold">
//               <li className="border-b py-3">
//                 <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
//               </li>
//               <li className="border-b py-3">
//                 <Link to="/AboutUs" onClick={() => setMenuOpen(false)}>About Us</Link>
//               </li>
//               <li className="border-b py-3">
//                 <Link to="/Production" onClick={() => setMenuOpen(false)}>Production</Link>
//               </li>
//               <li className="border-b py-3">
//                 <Link to="/Applications" onClick={() => setMenuOpen(false)}>Applications</Link>
//               </li>
//               <li className="border-b py-3">
//                 <Link to="/Industries" onClick={() => setMenuOpen(false)}>Industries</Link>
//               </li>
//               <li className="border-b py-3">
//                 <Link to="/Resources" onClick={() => setMenuOpen(false)}>Resources</Link>
//               </li>
//               <li className="border-b py-3">
//                 <Link to="/ContactUs" onClick={() => setMenuOpen(false)}>Contact Us</Link>
//               </li>

//               <li className="py-4">
//                 <button className="bg-green-600 text-white px-5 py-2 rounded-xl">
//                   Get In Touch
//                 </button>
//               </li>
//             </ul>
//           </div>
//         )}
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/AboutUs" element={<AboutUs />} />
//         <Route path="/Production" element={<Production />} />
//         <Route path="/Applications" element={<Applications />} />
//         <Route path="/Industries" element={<Industries />} />
//         <Route path="/Resources" element={<Resources />} />
//         <Route path="/ContactUs" element={<ContactUs />} />
//       </Routes>
//     </>
//   );
// };

// export default Header;



// Header.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";;
import logo from "./assets/toyota logo.png";
import "./Header.css";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <header>
        <div className="wrap bar">

          {/* Logo */}
          <Link className="logo" to="/">
            <img
              src={logo}
              alt="Toyota Chemical Industries"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav>

            {/* Home */}
            <div className="item">
              <Link to="/" >
                Home
              </Link>
            </div>

            {/* About */}
            <div className="item">
              <Link to="/about">
                About Us
                <span className="caret">▾</span>
              </Link>

              <div className="dd">
                <Link to="/about">
                  Company Overview
                </Link>

                <Link to="/about#people">
                  Board of Directors
                </Link>

                <Link to="/quality-certification">
                  Quality &amp; Certifications
                </Link>

                <div className="sep"></div>

                <div className="lbl">
                  Service Area
                </div>

                <Link to="/ion-exchange-resin-manufacturer-vapi">
                  Resin Manufacturer in Vapi
                </Link>

                <Link to="/ion-exchange-resin-supplier-valsad">
                  Resin Supplier in Valsad
                </Link>

                <Link to="/ion-exchange-resin-supplier-surat">
                  Resin Supplier in Surat
                </Link>

                <Link to="/ion-exchange-resin-supplier-daman">
                  Resin Supplier in Daman
                </Link>

                <Link to="/ion-exchange-resin-supplier-silvassa">
                  Resin Supplier in Silvassa
                </Link>
              </div>
            </div>

            {/* Products Mega Menu */}
            <div className="item">
              <Link to="/products">
                Products
                <span className="caret">▾</span>
              </Link>

              <div className="mega">
                <div className="mega-in">

                  {/* Column 1 */}
                  <div className="col">
                    <h4>Cation Exchange Resins</h4>

                    <Link to="/products/cation-exchange-resins/c60-softener-resin">
                      C 60 — Softener Grade
                    </Link>

                    <Link to="/products/cation-exchange-resins/c80-water-softener-resin">
                      C 80 — High-Crosslink Softener
                      <span className="star">★</span>
                    </Link>

                    <Link to="/products/cation-exchange-resins/c100h-dm-plant-resin">
                      C 100 H — DM Plant
                      <span className="star">★</span>
                    </Link>

                    <Link to="/products/cation-exchange-resins/c100na-demineralisation-resin">
                      C 100 Na — Demineralisation
                    </Link>

                    <Link to="/products/cation-exchange-resins/c100mp-macroporous-cation-resin">
                      C 100 MP — Macroporous
                    </Link>

                    <Link to="/products/cation-exchange-resins/wc50-weak-acid-cation-resin">
                      WC 50 — Weak Acid Cation
                    </Link>

                    <Link
                      className="hub"
                      to="/products/cation-exchange-resins"
                    >
                      All cation resins →
                    </Link>
                  </div>

                                    {/* Column 2 */}
                  <div className="col">
                    <h4>Anion Exchange Resins</h4>

                    <Link to="/products/anion-exchange-resins/a400-strong-base-anion-resin">
                      A 400 — Type 1 SBA, DM Plant
                      <span className="star">★</span>
                    </Link>

                    <Link to="/products/anion-exchange-resins/a400mb-mixed-bed-anion-resin">
                      A 400 MB — Mixed Bed Grade
                    </Link>

                    <Link to="/products/anion-exchange-resins/a600mp-macroporous-anion-resin">
                      A 600 MP — Macroporous Type 1
                    </Link>

                    <Link to="/products/anion-exchange-resins/a410-type-2-anion-resin">
                      A 410 — Type 2 SBA
                    </Link>

                    <Link to="/products/anion-exchange-resins/a610mp-macroporous-anion-resin">
                      A 610 MP — Macroporous Type 2
                    </Link>

                    <Link to="/products/anion-exchange-resins/a650mp-weak-base-anion-resin">
                      A 650 MP — Weak Base Anion
                    </Link>

                    <Link
                      className="hub"
                      to="/products/anion-exchange-resins"
                    >
                      All anion resins →
                    </Link>
                  </div>

                  {/* Column 3 */}
                  <div className="col">
                    <h4>Mixed Bed &amp; Softener</h4>

                    <Link to="/products/mixed-bed-resins/mb1151-mixed-bed-resin">
                      MB 1151 — Premium Mixed Bed
                    </Link>

                    <Link to="/products/mixed-bed-resins">
                      Mixed Bed Resins
                    </Link>

                    <Link to="/products/water-softener-resins">
                      Water Softener Resins
                    </Link>

                    <div
                      className="sep"
                      style={{
                        height: "1px",
                        background: "var(--line)",
                        margin: "10px 0",
                      }}
                    ></div>

                    <h4>Specialty</h4>

                    <Link to="/products/specialty-resins">
                      Chelating &amp; Indicator Resins
                    </Link>

                    <Link className="hub" to="/products">
                      View all products →
                    </Link>
                  </div>

                  {/* Column 4 */}
                  <div className="col">
                    <h4>By Application</h4>

                    <Link to="/applications/dm-plant-resin">
                      DM Plant Resin
                    </Link>

                    <Link to="/applications/water-softener-resin">
                      Water Softener Resin
                    </Link>

                    <Link to="/applications/mixed-bed-condensate-polishing">
                      Condensate Polishing
                    </Link>

                    <Link to="/applications/boiler-feed-water-treatment">
                      Boiler Feed Water
                    </Link>

                    <Link to="/applications/etp-wastewater-treatment">
                      ETP / Wastewater
                    </Link>

                    <Link to="/applications/dealkalisation-resin">
                      Dealkalisation
                    </Link>
                  </div>

                  {/* Promo Card */}
                  <div className="promo">
                    <b>Need the specification?</b>

                    <p>
                      Bead size, total exchange capacity and sieve analysis —
                      on every grade's technical data sheet.
                    </p>

                    <Link to="/resources/tds-downloads">
                      Download a TDS →
                    </Link>
                  </div>

                </div>
              </div>
            </div>

                        {/* Applications */}
            <div className="item">
              <Link to="/applications">
                Applications
                <span className="caret">▾</span>
              </Link>

              <div className="dd">
                <Link to="/applications/dm-plant-resin">
                  DM Plant / Demineralisation
                </Link>

                <Link to="/applications/water-softener-resin">
                  Water Softening
                </Link>

                <Link to="/applications/mixed-bed-condensate-polishing">
                  Mixed Bed / Condensate Polishing
                </Link>

                <Link to="/applications/boiler-feed-water-treatment">
                  Boiler Feed Water Treatment
                </Link>

                <Link to="/applications/etp-wastewater-treatment">
                  ETP / Wastewater Treatment
                </Link>

                <Link to="/applications/dealkalisation-resin">
                  Dealkalisation
                </Link>

                <div className="sep"></div>

                <Link
                  to="/applications"
                  style={{ fontWeight: 600, color: "var(--blue)" }}
                >
                  All Applications →
                </Link>
              </div>
            </div>

            {/* Industries */}
            <div className="item">
              <Link to="/industries">
                Industries
                <span className="caret">▾</span>
              </Link>

              <div className="dd">
                <Link to="/industries/pharmaceutical-water-treatment">
                  Pharmaceutical
                </Link>

                <Link to="/industries/power-thermal-plants">
                  Power &amp; Thermal Plants
                </Link>

                <Link to="/industries/sugar-processing">
                  Sugar Processing
                </Link>

                <Link to="/industries/textile-dye">
                  Textile &amp; Dye
                </Link>

                <Link to="/industries/chemical-intermediates">
                  Chemical &amp; Intermediates
                </Link>

                <Link to="/industries/paper-pulp">
                  Paper &amp; Pulp
                </Link>

                <Link to="/industries/food-beverage">
                  Food &amp; Beverage
                </Link>

                <div className="sep"></div>

                <Link
                  to="/industries"
                  style={{ fontWeight: 600, color: "var(--blue)" }}
                >
                  All Industries →
                </Link>
              </div>
            </div>

            {/* Partners */}
            <div className="item">
              <Link to="/partners">
                Partners
              </Link>
            </div>

            {/* Resources */}
            <div className="item">
              <Link to="/resources">
                Resources
                <span className="caret">▾</span>
              </Link>

              <div className="dd">
                <Link to="/resources/tds-downloads">
                  TDS / Datasheet Downloads
                </Link>

                <Link to="/resources/resin-selector">
                  Resin Selector Tool
                </Link>

                <Link to="/blog">
                  Knowledge Hub / Blog
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div className="item">
              <Link to="/contact">
                Contact Us
              </Link>
            </div>

            {/* CTA Button */}
            <Link className="btn" to="/contact">
              Get In Touch
            </Link>
          </nav>

          {/* Hamburger Button */}
          <button
            className="burger"
            aria-label="Menu"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            ☰
          </button>

        </div>
      </header>
            {/* Mobile Menu */}
      <div className={`msheet ${mobileMenu ? "open" : ""}`}>

        <Link className="mflat" to="/" onClick={() => setMobileMenu(false)}>
          Home
        </Link>

        {/* About */}
        <details className="macc">
          <summary>About Us</summary>

          <div className="sub">
            <Link to="/about">Company Overview</Link>
            <Link to="/about#people">Board of Directors</Link>
            <Link to="/quality-certifications">
              Quality & Certifications
            </Link>

            <h4>Service Area</h4>

            <Link to="/ion-exchange-resin-manufacturer-vapi">Vapi</Link>
            <Link to="/ion-exchange-resin-supplier-valsad">Valsad</Link>
            <Link to="/ion-exchange-resin-supplier-surat">Surat</Link>
            <Link to="/ion-exchange-resin-supplier-daman">Daman</Link>
            <Link to="/ion-exchange-resin-supplier-silvassa">Silvassa</Link>
          </div>
        </details>

        {/* Products */}
        <details className="macc">
          <summary>Products</summary>

          <div className="sub">
            <h4>Cation</h4>

            <Link to="/products/cation-exchange-resins/c60-softener-resin">C 60</Link>
            <Link to="/products/cation-exchange-resins/c80-water-softener-resin">C 80 ★</Link>
            <Link to="/products/cation-exchange-resins/c100h-dm-plant-resin">C 100 H ★</Link>
            <Link to="/products/cation-exchange-resins/c100na-demineralisation-resin">C 100 Na</Link>
            <Link to="/products/cation-exchange-resins/c100mp-macroporous-cation-resin">C 100 MP</Link>
            <Link to="/products/cation-exchange-resins/wc50-weak-acid-cation-resin">WC 50</Link>

            <h4>Anion</h4>

            <Link to="/products/anion-exchange-resins/a400-strong-base-anion-resin">A 400 ★</Link>
            <Link to="/products/anion-exchange-resins/a400mb-mixed-bed-anion-resin">A 400 MB</Link>
            <Link to="/products/anion-exchange-resins/a600mp-macroporous-anion-resin">A 600 MP</Link>
            <Link to="/products/anion-exchange-resins/a410-type-2-anion-resin">A 410</Link>
            <Link to="/products/anion-exchange-resins/a610mp-macroporous-anion-resin">A 610 MP</Link>
            <Link to="/products/anion-exchange-resins/a650mp-weak-base-anion-resin">A 650 MP</Link>

            <h4>Mixed Bed, Softener & Specialty</h4>

            <Link to="/products/mixed-bed-resins/mb1151-mixed-bed-resin">
              MB 1151
            </Link>

            <Link to="/products/water-softener-resins">
              Water Softener Resins
            </Link>

            <Link to="/products/specialty-resins">
              Specialty Resins
            </Link>

            <Link
              to="/products"
              style={{ fontWeight: 600, color: "var(--blue)" }}
            >
              View All Products →
            </Link>
          </div>
        </details>

        {/* Applications */}
        <details className="macc">
          <summary>Applications</summary>

          <div className="sub">
            <Link to="/applications/dm-plant-resin">
              DM Plant / Demineralisation
            </Link>

            <Link to="/applications/water-softener-resin">
              Water Softening
            </Link>

            <Link to="/applications/mixed-bed-condensate-polishing">
              Mixed Bed / Condensate Polishing
            </Link>

            <Link to="/applications/boiler-feed-water-treatment">
              Boiler Feed Water
            </Link>

            <Link to="/applications/etp-wastewater-treatment">
              ETP / Wastewater
            </Link>

            <Link to="/applications/dealkalisation-resin">
              Dealkalisation
            </Link>
          </div>
        </details>

        {/* Industries */}
        <details className="macc">
          <summary>Industries</summary>

          <div className="sub">
            <Link to="/industries/pharmaceutical-water-treatment">
              Pharmaceutical
            </Link>

            <Link to="/industries/power-thermal-plants">
              Power & Thermal
            </Link>

            <Link to="/industries/sugar-processing">
              Sugar Processing
            </Link>

            <Link to="/industries/textile-dye">
              Textile & Dye
            </Link>

            <Link to="/industries/chemical-intermediates">
              Chemical & Intermediates
            </Link>

            <Link to="/industries/paper-pulp">
              Paper & Pulp
            </Link>

            <Link to="/industries/food-beverage">
              Food & Beverage
            </Link>
          </div>
        </details>

        <Link
          className="mflat"
          to="/oem-dealer-partners"
        >
          Partners (OEM / Dealer)
        </Link>

        <details className="macc">
          <summary>Resources</summary>

          <div className="sub">
            <Link to="/resources/tds-downloads">
              TDS / Datasheet Downloads
            </Link>

            <Link to="/resources/resin-selector">
              Resin Selector Tool
            </Link>

            <Link to="/blog">
              Knowledge Hub / Blog
            </Link>
          </div>
        </details>

        <Link className="mflat" to="/contact">
          Contact Us
        </Link>

        <div className="mcta">
          <a className="btn btn-ghost" href="tel:+912602432021">
            Call
          </a>

          <a
            className="btn"
            href="https://wa.me/919898701010"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>

      </div>
    </>
  );
};

export default Header;