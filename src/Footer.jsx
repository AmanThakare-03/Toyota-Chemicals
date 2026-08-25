import React from "react";
import "./Footer.css"

const Footer =()=>{
    return(
        <>
        <footer>
        <div className="wrap f-grid">
          <div>
            <img src="toyota logo copy.png" alt="Toyota Chemical Industries logo" />
            <p className="text-amber-50">A leading ion exchange resin manufacturer in India since 1972, delivering world-class cation, anion and mixed bed resins for water treatment and industrial applications — made at our own plant in GIDC Vapi, Gujarat.</p>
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
            <p><strong style={{ color: '#fff' }}>Factory</strong><br />Plot 106/1, Vapi–Silvassa Road,<br />GIDC Vapi, Gujarat 396195, India</p>
            <p style={{ marginTop: 10 }}>
              <a href="tel:+912602432021">+91 260 2432021</a>
              <a href="mailto:info@toyotachemicals.co.in">info@toyotachemicals.co.in</a>
            </p>
            <a className="btn btn-green" style={{ marginTop: 12 }} href="/contact">Enquire Now →</a>
          </div>
        </div>
        <div className="wrap f-bottom">
          <span>© 2026 Toyota Chemical Industries Private Limited. All Rights Reserved.</span>
          <span><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms &amp; Conditions</a> · <a href="/sitemap">Sitemap</a></span>
        </div>
        <hr/>

      <div className="sticky">
        <a className="btn btn-navy" href="tel:+912602432021">Call</a>
        <a className="btn btn-green" href="https://wa.me/919898701010">WhatsApp</a>
        <a className="btn btn-ghost" href="/contact">Enquire</a>
      </div>
      </footer>

        </>
    )
}

export default Footer;