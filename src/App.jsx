"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./i18n"; // Import i18n configuration
import {
  Hero,
  Navbar,
  Contact,
  Footer,
  Portfolio,
  Process,
  Services,
  Testimonials,
  VideoHighlights,
} from "./components";

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const currentLang = i18n.language || "ar";
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <VideoHighlights />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
