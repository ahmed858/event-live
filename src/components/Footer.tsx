"use client";
import { useTranslation } from "@/hooks/useTranslation";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  const {t} = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: t("footer.links.services.exhibitions"), href: "#services" },
      { name: t("footer.links.services.festivals"), href: "#services" },
      { name: t("footer.links.services.conferences"), href: "#services" },
      { name: t("footer.links.services.corporate"), href: "#services" },
    ],
    company: [
      { name: t("footer.links.company.about"), href: "#about" },
      { name: t("footer.links.company.portfolio"), href: "#portfolio" },
      { name: t("footer.links.company.process"), href: "#process" },
      { name: t("footer.links.company.contact"), href: "#contact" },
    ],
    legal: [
      { name: t("footer.links.legal.privacy"), href: "#privacy" },
      { name: t("footer.links.legal.terms"), href: "#terms" },
      { name: t("footer.links.legal.refund"), href: "#refund" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Youtube, href: "#", name: "YouTube" },
    { icon: Linkedin, href: "#", name: "LinkedIn" },
  ];

  // whats app link
  const phoneNumber = "+201027965776"; // your number in international format
  const message = "Hello, I want to know more!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  //------
  return (
    <footer className="bg-primary text-white">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <h3 className="text-3xl font-bold mb-4">EventLive</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                {t("footer.description")}
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-x-3">
                <Phone size={20} className="text-gold" />

                <a
                  href={whatsappUrl}
                  className="hover:text-gold transition-colors duration-300"
                >
                  0536753679
                </a>
              </div>
              <div className="flex items-center gap-x-3">
                <Mail size={20} className="text-gold" />
                <a
                  href="mailto:eventliveksa@gmail.com"
                  className="hover:text-gold transition-colors duration-300"
                >
                  eventliveksa@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-x-3">
                <MapPin size={20} className="text-gold" />
                <span>{t("footer.location")}</span>
              </div>
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-6">
              {t("footer.sections.services")}
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6">
              {t("footer.sections.company")}
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Social Media & Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-gray-700"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center gap-x-6">
              <span className="text-gray-300">
                {t("footer.social.followUs")}
              </span>
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gold transition-colors duration-300"
                    aria-label={social.name}
                  >
                    <IconComponent size={20} />
                  </motion.a>
                );
              })}
            </div>

            {/* Newsletter Signup */}
            <div className="flex flex-wrap items-center gap-x-4">
              <span className="text-gray-300 whitespace-nowrap">
                {t("footer.newsletter.title")}
              </span>
              <div className="flex">
                <input
                  type="email"
                  placeholder={t("footer.newsletter.placeholder")}
                  className="px-4 py-2 bg-gray-700 text-white rtl:rounded-r-lg ltr:rounded-l-lg border-none focus:ring-2 focus:ring-gold focus:outline-none"
                />
                <button className="px-6 py-2 bg-gold text-primary rtl:rounded-l-lg font-medium ltr:rounded-r-lg hover:bg-gold/90 transition-colors duration-300">
                  {t("footer.newsletter.subscribe")}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © {currentYear} EventLive. {t("footer.copyright")}
            </div>

            <div className="flex items-center space-x-6 space-x-reverse text-sm">
              {footerLinks.legal.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
