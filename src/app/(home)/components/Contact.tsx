"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { motion } from "framer-motion";
import {
  Calendar,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Upload,
  User,
} from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const {t} = useTranslation();
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    eventType: string;
    eventDate: string;
    details: string;
    file: File | null;
  }>({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    details: "",
    file: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypes = [
    t("contact.form.eventTypes.exhibition"),
    t("contact.form.eventTypes.festival"),
    t("contact.form.eventTypes.conference"),
    t("contact.form.eventTypes.corporate"),
    t("contact.form.eventTypes.opening"),
    t("contact.form.eventTypes.national"),
    t("contact.form.eventTypes.realestate"),
    t("contact.form.eventTypes.product"),
    t("contact.form.eventTypes.other"),
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    setFormData((prev) => ({
      ...prev,
      file: file,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form submitted:", formData);
    alert(t("contact.form.successMessage"));

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: "",
      details: "",
      file: null,
    });

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1D37] mb-4 sm:mb-6 px-4">
            {t("contact.title")}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4">
            {t("contact.description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0A1D37] mb-4 sm:mb-6 px-4 sm:px-0">
                {t("contact.info.title")}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 sm:mb-8 px-4 sm:px-0">
                {t("contact.info.description")}
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-x-3 sm:gap-x-4 gap-x-reverse p-3 sm:p-4 bg-gray-50 rounded-lg"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-white sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-[#0A1D37] text-sm sm:text-base">
                    {t("contact.info.phone.label")}
                  </h4>
                  <a
                    href="tel:0536753679"
                    className="text-gray-600 hover:text-gold transition-colors duration-300 text-sm sm:text-base break-all"
                  >
                    0536753679
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-x-3 sm:gap-x-4 gap-x-reverse p-3 sm:p-4 bg-gray-50 rounded-lg"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-white sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-[#0A1D37] text-sm sm:text-base">
                    {t("contact.info.email.label")}
                  </h4>
                  <a
                    href="mailto:eventliveksa@gmail.com"
                    className="text-gray-600 hover:text-gold transition-colors duration-300 text-sm sm:text-base break-all"
                  >
                    eventliveksa@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-x-3 sm:gap-x-4 gap-x-reverse p-3 sm:p-4 bg-gray-50 rounded-lg"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-white sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-[#0A1D37] text-sm sm:text-base">
                    {t("contact.info.location.label")}
                  </h4>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {t("contact.info.location.address")}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {t("contact.info.location.coverage")}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Working Hours */}
            <div className="bg-[#0A1D37] rounded-xl p-4 sm:p-6 text-white mx-4 sm:mx-0">
              <h4 className="font-bold text-lg sm:text-xl mb-3 sm:mb-4">
                {t("contact.info.hours.title")}
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm sm:text-base">
                  <span>{t("contact.info.hours.weekdays")}</span>
                  <span>{t("contact.info.hours.weekdaysTime")}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span>{t("contact.info.hours.weekend")}</span>
                  <span>{t("contact.info.hours.weekendTime")}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="px-4 sm:px-0"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 rounded-xl p-4 sm:p-6 lg:p-8 shadow-lg"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A1D37] mb-4 sm:mb-6">
                {t("contact.form.title")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[#0A1D37] font-medium mb-2 text-sm sm:text-base"
                  >
                    <User size={16} className="inline ml-2 sm:w-4 sm:h-4" />
                    {t("contact.form.name.label")} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    placeholder={t("contact.form.name.placeholder")}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[#0A1D37] font-medium mb-2 text-sm sm:text-base"
                  >
                    <Mail size={16} className="inline ml-2 sm:w-4 sm:h-4" />
                    {t("contact.form.email.label")} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    placeholder={t("contact.form.email.placeholder")}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[#0A1D37] font-medium mb-2 text-sm sm:text-base"
                >
                  <Phone size={16} className="inline ml-2 sm:w-4 sm:h-4" />
                  {t("contact.form.phone.label")} *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                  placeholder={t("contact.form.phone.placeholder")}
                />
              </div>
              <div>
                <label
                  htmlFor="eventType"
                  className="block text-[#0A1D37] font-medium mb-2 text-sm sm:text-base"
                >
                  {t("contact.form.eventType.label")} *
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                >
                  <option value="">
                    {t("contact.form.eventType.placeholder")}
                  </option>
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4 sm:mb-6">
                <label
                  htmlFor="eventDate"
                  className="block text-[#0A1D37] font-medium mb-2 text-sm sm:text-base"
                >
                  <Calendar size={16} className="inline ml-2 sm:w-4 sm:h-4" />
                  {t("contact.form.eventDate.label")}
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                />
              </div>
              <div className="mb-4 sm:mb-6">
                <label
                  htmlFor="details"
                  className="block text-[#0A1D37] font-medium mb-2 text-sm sm:text-base"
                >
                  <MessageSquare
                    size={16}
                    className="inline ml-2 sm:w-4 sm:h-4"
                  />
                  {t("contact.form.details.label")} *
                </label>
                <textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300 resize-none text-sm sm:text-base"
                  placeholder={t("contact.form.details.placeholder")}
                />
              </div>
              <div className="mb-4 sm:mb-6">
                <label
                  htmlFor="file"
                  className="block text-white font-medium mb-2 bg-[#0A1D37]/90 px-2 py-1 rounded text-sm sm:text-base"
                >
                  <Upload size={16} className="inline ml-2 sm:w-4 sm:h-4" />
                  {t("contact.form.file.label")}
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-gold transition-colors duration-300">
                    {formData.file ? (
                      <span className="text-gold text-sm sm:text-base break-all">
                        {formData.file.name}
                      </span>
                    ) : (
                      <span className="text-gray-500 text-sm sm:text-base">
                        {t("contact.form.file.placeholder")}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 mt-2">
                  {t("contact.form.file.note")}
                </p>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 sm:py-4 rounded-lg font-bold text-white transition-all duration-300 flex items-center justify-center space-x-2 space-x-reverse touch-manipulation text-sm sm:text-base ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gold hover:bg-gold/90"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>{t("contact.form.submitting")}</span>
                  </>
                ) : (
                  <>
                    <Send size={18} className="sm:w-5 sm:h-5" />
                    <span>{t("contact.form.submit")}</span>
                  </>
                )}
              </motion.button>
            </form>
            {/* Closing tag for motion.div added below */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
