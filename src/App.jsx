import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import Home from "./Home";
import AboutUs from "./AboutUs";
import Production from "./product/Production";
import Applications from "./Applications";
import Industries from "./Industries";
import Resources from "./Resources";
import ContactUs from "./ContactUs";
import Partners from "./Partners";
import Quality from "./Quality-certifications";


function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<Production />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/Partners" element={<Partners />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/quality-certification" element={<Quality />} />
          
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;