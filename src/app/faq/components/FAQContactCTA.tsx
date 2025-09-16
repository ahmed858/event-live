"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "@/hooks/useTranslation";

export const FAQContactCTA = () => {
  const { t } = useTranslation('faq.contact');

  return (
    <section className="py-16 bg-gradient-to-br from-primary via-primary/95 to-primary/80 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gold/10 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-action/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-gold rounded-full animate-pulse" />
      <div className="absolute top-1/4 right-1/4 w-1 h-1 bg-action rounded-full animate-pulse delay-500" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-white/95 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-white/15 backdrop-blur-sm border-white/20 hover:border-gold/50 hover:bg-white/20 transition-all duration-300 group hover:shadow-xl hover:shadow-gold/20">
              <CardContent className="p-6 text-center">
                <div className="bg-gold/20 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-gold/30">
                  <Phone className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{t('methods.call.title')}</h3>
                <p className="text-white/90 mb-4 text-sm">
                  {t('methods.call.description')}
                </p>
                <Button 
                  variant="outline" 
                  className="border-gold/50 text-gold hover:bg-gold hover:text-primary hover:shadow-lg hover:shadow-gold/30 transition-all duration-300"
                  asChild
                >
                  <a href="tel:0536753679">
                    0536753679
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-white/15 backdrop-blur-sm border-white/20 hover:border-actionAlt/50 hover:bg-white/20 transition-all duration-300 group hover:shadow-xl hover:shadow-actionAlt/20">
              <CardContent className="p-6 text-center">
                <div className="bg-actionAlt/20 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-actionAlt/30">
                  <Mail className="w-8 h-8 text-actionAlt" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{t('methods.email.title')}</h3>
                <p className="text-white/90 mb-4 text-sm">
                  {t('methods.email.description')}
                </p>
                <Button 
                  variant="outline" 
                  className="border-actionAlt/50 text-actionAlt hover:bg-actionAlt hover:text-white hover:shadow-lg hover:shadow-actionAlt/30 transition-all duration-300 text-sm"
                  asChild
                >
                  <a href="mailto:eventliveksa@gmail.com">
                    eventliveksa@gmail.com
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-white/15 backdrop-blur-sm border-white/20 hover:border-action/50 hover:bg-white/20 transition-all duration-300 group hover:shadow-xl hover:shadow-action/20">
              <CardContent className="p-6 text-center">
                <div className="bg-action/20 rounded-full p-4 w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-action/30">
                  <MessageCircle className="w-8 h-8 text-action" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{t('methods.chat.title')}</h3>
                <p className="text-white/90 mb-4 text-sm">
                  {t('methods.chat.description')}
                </p>
                <Button 
                  variant="outline" 
                  className="border-action/50 text-action hover:bg-action hover:text-white hover:shadow-lg hover:shadow-action/30 transition-all duration-300"
                  onClick={() => {
                    // This would typically open a chat widget
                    window.open('https://wa.me/966536753679', '_blank');
                  }}
                >
                  {t('methods.chat.title')}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button 
            size="lg" 
            className="bg-action hover:bg-action/90 text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl hover:shadow-action/30 transform hover:scale-105 transition-all duration-300"
            asChild
          >
            <a href="/#contact">
              {t('cta')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
