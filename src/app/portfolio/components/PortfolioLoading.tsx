"use client";

import { useTranslation } from "@/hooks/useTranslation";
import { motion } from "framer-motion";

export const PortfolioLoading = () => {
  const { t } = useTranslation('portfolio');

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutralBg via-white to-neutralBg flex items-center justify-center">
      <motion.div className="text-center">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 1, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full mx-auto mb-6"
        />
        
        <motion.h2 
          className="text-2xl font-bold text-primary mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {t('loading.title')}
        </motion.h2>
        
        <motion.p 
          className="text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t('loading.description')}
        </motion.p>
        
        <motion.div 
          className="flex justify-center space-x-2 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-primary rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};
