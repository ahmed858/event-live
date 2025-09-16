"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "../app/(home)/components/LanguageSwitcher";
import { useTranslation } from "@/hooks/useTranslation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Define navigation items
  const navItems = [
    { key: 'home', href: '/', label: t('nav.home') },
    { key: 'portfolio', href: '/portfolio', label: t('nav.portfolio') },
    { key: 'faq', href: '/faq', label: t('nav.faq') }
  ];  // Home page sections (only show when on home page)
  const homePageSections = [
    { name: t("nav.services"), href: "#services" },
    { name: t("nav.process"), href: "#process" },
    { name: t("nav.contact"), href: "#contact" },
  ];


  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-black/30 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`text-xl sm:text-2xl md:text-3xl font-bold transition-all duration-500 cursor-pointer ${
                  isScrolled ? "text-[#0A1D37]" : "text-gold"
                }`}
              >
                EventLive
              </motion.div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center gap-x-4 lg:gap-x-8">
              {[
                { key: 'home', href: '/', label: t('nav.home') },
                { key: 'portfolio', href: '/portfolio', label: t('nav.portfolio') },
                { key: 'faq', href: '/faq', label: t('nav.faq') }
              ].map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link 
                      href={item.href}
                      className={`text-sm lg:text-base font-medium transition-all duration-500 hover:text-gold px-2 py-1 rounded-md ${
                        isScrolled
                          ? isActive
                            ? "text-gold bg-black/5"
                            : "text-[#0A1D37] hover:bg-black/5"
                          : isActive
                            ? "text-gold bg-white/10"
                            : "text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Contact Info and Language Switcher */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4 space-x-reverse">
            <LanguageSwitcher isScrolled={isScrolled} />

            <motion.a
              href="tel:0536753679"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center gap-x-2 text-sm transition-all duration-500 hover:text-gold px-2 py-1 rounded-md ${
                isScrolled
                  ? "text-[#0A1D37] hover:bg-black/5"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <Phone size={16} />
              <span>0536753679</span>
            </motion.a>

            <motion.a
              href="mailto:eventliveksa@gmail.com"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className={`flex items-center gap-x-2 text-sm transition-all duration-500 hover:text-gold px-2 py-1 rounded-md ${
                isScrolled
                  ? "text-[#0A1D37] hover:bg-black/5"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <Mail size={16} />
              <span className="hidden xl:inline">eventliveksa@gmail.com</span>
            </motion.a>
          </div>

          {/* Mobile menu button and language switcher */}
          <div className="md:hidden flex items-center space-x-2 space-x-reverse">
            <LanguageSwitcher isScrolled={isScrolled} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-all duration-500 touch-manipulation ${
                isScrolled
                  ? "text-[#0A1D37] hover:bg-black/5"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="px-4 sm:px-6 py-4 space-y-3">
              {[
                { key: 'home', href: '/', label: t('nav.home') },
                { key: 'portfolio', href: '/portfolio', label: t('nav.portfolio') },
                { key: 'faq', href: '/faq', label: t('nav.faq') }
              ].map((item, index) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block transition-colors duration-300 font-medium py-2 px-2 rounded-md hover:bg-gray-50 touch-manipulation ${
                        isActive
                          ? "text-gold bg-gray-50"
                          : "text-[#0A1D37] hover:text-gold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <div className="pt-3 border-t border-gray-200 space-y-3">
                <a
                  href="tel:0536753679"
                  className="flex items-center gap-x-2 text-[#0A1D37] hover:text-gold transition-colors duration-300 py-2 px-2 rounded-md hover:bg-gray-50 touch-manipulation"
                >
                  <Phone size={16} />
                  <span>0536753679</span>
                </a>
                <a
                  href="mailto:eventliveksa@gmail.com"
                  className="flex items-center gap-x-2 text-[#0A1D37] hover:text-gold transition-colors duration-300 py-2 px-2 rounded-md hover:bg-gray-50 touch-manipulation break-all"
                >
                  <Mail size={16} />
                  <span>eventliveksa@gmail.com</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
