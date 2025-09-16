"use client";

import CountUp from "@/components/ui/count-up";
import { PROFESSIONAL_EVENT_PHOTOGRAPHY_SETUP_WITH_CAMERAS } from "@/Constants";
import { motion } from "framer-motion";
import { ArrowLeft, Play } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export default function Hero() {
  const { t } = useTranslation();

  const containerVariants = {
    visible: () => ({
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    }),
    invisible: () => ({ opacity: 0 }),
  };

  const itemVariants = {
    visible: () => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    }),
    invisible: () => ({ opacity: 0, y: 30 }),
  };

  return (
    <section
      id="home"
      className="relative sm:min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1D37]/90 via-[#0A1D37]/80 to-[#0A1D37]/70 z-10 w-full h-full"></div>
        <img
          src={PROFESSIONAL_EVENT_PHOTOGRAPHY_SETUP_WITH_CAMERAS}
          alt={t("hero.backgroundAlt")}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-20 xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-14 sm:py-16 md:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto pt-2"
        >
          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 leading-tight text-white drop-shadow-[3px_3px_6px_rgba(0,0,0,0.9)] px-2"
          >
            {t("hero.title.line1")}
            <br />
            <span className="text-gold drop-shadow-[3px_3px_6px_rgba(0,0,0,0.9)]">
              {t("hero.title.line2")}
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 leading-relaxed text-white/90 max-w-4xl mx-auto drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)] px-4"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-gold hover:bg-gold/90 text-[#0A1D37] px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-x-2 space-x-reverse group shadow-lg touch-manipulation"
            >
              <span className="text-sm sm:text-base">
                {t("hero.cta.quote")}
              </span>
              <ArrowLeft
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto border-2 border-gold text-gold hover:bg-gold hover:text-[#0A1D37] px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-x-2 space-x-reverse group shadow-lg touch-manipulation"
            >
              <Play
                size={18}
                className="group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-sm sm:text-base">
                {t("hero.cta.portfolio")}
              </span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-12 sm:mt-16 grid grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto px-4"
          >
            <div className="text-center py-4">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold mb-2 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
                <CountUp
                  from={0}
                  to={500}
                  separator=","
                  direction="up"
                  duration={2}
                  className="count-up-text"
                />
                +
              </div>
              <div className="text-sm sm:text-base text-white/80 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
                {t("hero.stats.events")}
              </div>
            </div>
            <div className="text-center py-4">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold mb-2 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
                <CountUp
                  from={0}
                  to={8}
                  separator=","
                  direction="up"
                  duration={2}
                  className="count-up-text"
                />
              </div>
              <div className="text-sm sm:text-base text-white/80 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
                {t("hero.stats.experience")}
              </div>
            </div>
            <div className="text-center py-4">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gold mb-2 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
                <CountUp
                  from={0}
                  to={100}
                  separator=","
                  direction="up"
                  duration={2}
                  className="count-up-text"
                />
                %
              </div>
              <div className="text-sm sm:text-base text-white/80 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
                {t("hero.stats.satisfaction")}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-white/70 rounded-full flex justify-center drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-1 h-2 sm:h-3 bg-white/80 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
