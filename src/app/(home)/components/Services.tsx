"use client";
import { useTranslation } from "@/hooks/useTranslation";
import { motion } from "framer-motion";
import {
  Building,
  Music,
  Flag,
  Scissors,
  Users,
  Home,
  ShoppingBag,
} from "lucide-react";

const Services = () => {
  const {t} = useTranslation();

  const services = [
    {
      icon: Building,
      title: t("services.exhibitions.title"),
      description: t("services.exhibitions.description"),
      color: "bg-blue-500",
    },
    {
      icon: Music,
      title: t("services.festivals.title"),
      description: t("services.festivals.description"),
      color: "bg-purple-500",
    },
    {
      icon: Flag,
      title: t("services.national.title"),
      description: t("services.national.description"),
      color: "bg-green-500",
    },
    {
      icon: Scissors,
      title: t("services.openings.title"),
      description: t("services.openings.description"),
      color: "bg-orange-500",
    },
    {
      icon: Users,
      title: t("services.conferences.title"),
      description: t("services.conferences.description"),
      color: "bg-red-500",
    },
    {
      icon: Building,
      title: t("services.corporate.title"),
      description: t("services.corporate.description"),
      color: "bg-indigo-500",
    },
    {
      icon: Home,
      title: t("services.realestate.title"),
      description: t("services.realestate.description"),
      color: "bg-teal-500",
    },
    {
      icon: ShoppingBag,
      title: t("services.advertising.title"),
      description: t("services.advertising.description"),
      color: "bg-pink-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1D37] mb-4 sm:mb-6 px-4">
            {t("services.title")}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4">
            {t("services.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
                className="bg-white rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer touch-manipulation"
              >
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 ${service.color} rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto sm:mx-0`}
                >
                  <IconComponent
                    size={24}
                    className="text-white sm:w-8 sm:h-8"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0A1D37] mb-2 sm:mb-3 group-hover:text-gold transition-colors duration-300 text-center sm:text-right">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed text-center sm:text-right">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Services Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 sm:mt-16 text-center px-4"
        >
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg max-w-5xl mx-auto">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0A1D37] mb-3 sm:mb-4">
              {t("services.location.title")}
            </h3>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              {t("services.location.description")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
