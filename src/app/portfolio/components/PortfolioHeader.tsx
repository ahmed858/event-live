"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Camera, Video, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";

export const PortfolioHeader = () => {
  const router = useRouter();
  const { t } = useTranslation('portfolio.header');

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary via-primary/95 to-primary/80 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/assets/professional-business-conference-with-speakers-and.jpg')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-transparent to-primary/50" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          {/* <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-8 text-white/90 hover:text-white hover:bg-white/10 border border-white/20 hover:border-gold transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {tNav('home')}
          </Button> */}
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {t('title')}
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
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
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Camera className="w-5 h-5 text-gold" />
              <span>500+ {t('eventsDocumented')}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Video className="w-5 h-5 text-gold" />
              <span>{t('professionalVideography')}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Monitor className="w-5 h-5 text-gold" />
              <span>{t('liveStreamingServices')}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
