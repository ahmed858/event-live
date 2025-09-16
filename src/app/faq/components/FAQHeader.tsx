"use client";

import { motion } from "framer-motion";
import { ArrowLeft, HelpCircle, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";

export const FAQHeader = () => {
  const router = useRouter();
  const { t } = useTranslation('faq.header');

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary via-primary/95 to-primary/80 overflow-hidden min-h-screen flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/assets/professional-business-conference-with-speakers-and.jpg')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/80" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gold/20 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-action/20 rounded-full blur-2xl" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-gold rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-action rounded-full animate-pulse delay-300" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          {/* <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-8 text-white/90 hover:text-white hover:bg-actionAlt/20 border border-white/20 hover:border-gold hover:shadow-lg hover:shadow-gold/20 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('backButton')}
          </Button> */}
          
          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-actionAlt/20 to-primary/20 backdrop-blur-sm rounded-full p-6 border border-gold/30 shadow-xl shadow-gold/10">
              <HelpCircle className="w-12 h-12 text-gold drop-shadow-sm" />
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {t('title').split(' ').slice(0, -1).join(' ')} <span className="text-gold">{t('title').split(' ').slice(-1)}</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {t('subtitle')}
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-6 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2 bg-gradient-to-r from-actionAlt/20 to-actionAlt/10 backdrop-blur-sm px-4 py-2 rounded-full border border-actionAlt/30 hover:border-actionAlt/50 transition-all duration-300 hover:shadow-lg hover:shadow-actionAlt/20">
              <MessageCircle className="w-5 h-5 text-actionAlt" />
              <span>{t('badges.quickAnswers')}</span>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-action/20 to-action/10 backdrop-blur-sm px-4 py-2 rounded-full border border-action/30 hover:border-action/50 transition-all duration-300 hover:shadow-lg hover:shadow-action/20">
              <Phone className="w-5 h-5 text-action" />
              <span>{t('badges.expertSupport')}</span>
            </div>
            <div className="flex items-center gap-2 bg-gradient-to-r from-gold/20 to-gold/10 backdrop-blur-sm px-4 py-2 rounded-full border border-gold/30 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/20">
              <HelpCircle className="w-5 h-5 text-gold" />
              <span>{t('badges.assistance')}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
