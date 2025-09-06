"use client"

import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import "./i18n" // Import i18n configuration
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Portfolio from "./components/Portfolio"
import Process from "./components/Process"
import VideoHighlights from "./components/VideoHighlights"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const currentLang = i18n.language || "ar"
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = currentLang
  }, [i18n.language])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      {/* <Services />
      <Portfolio />
      <Process />
      <VideoHighlights />
      <Testimonials /> */}
      <Contact />
      <Footer />
    </div>
  )
}

export default App
