"use client";
import { useTranslation } from "@/hooks/useTranslation";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, Camera } from "lucide-react";

const Process = () => {
  const {t} = useTranslation();

  const steps = [
    {
      icon: MessageCircle,
      title: t("process.steps.consultation.title"),
      description: t("process.steps.consultation.description"),
      step: "01",
    },
    {
      icon: Calendar,
      title: t("process.steps.planning.title"),
      description: t("process.steps.planning.description"),
      step: "02",
    },
    {
      icon: Camera,
      title: t("process.steps.execution.title"),
      description: t("process.steps.execution.description"),
      step: "03",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="process" className="section-padding bg-neutralBg">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            {t("process.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("process.description")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative text-center group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gold text-primary font-bold text-xl rounded-full flex items-center justify-center shadow-lg">
                  {step.step}
                </div>

                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300"
                >
                  <IconComponent size={32} className="text-action" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-4 group-hover:text-action transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
         <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
            onClick={() => {
              const section = document.getElementById("contact");
              section?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {t("process.cta")}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
