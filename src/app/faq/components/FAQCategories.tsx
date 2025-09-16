"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FAQCategory } from "../types";
import { useTranslation } from "@/hooks/useTranslation";

interface FAQCategoriesProps {
  categories: FAQCategory[];
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
}

export const FAQCategories = ({ 
  categories, 
  selectedCategory, 
  onCategorySelect 
}: FAQCategoriesProps) => {
  const { t } = useTranslation('faq.categories');

  return (
    <section className="py-12 bg-gradient-to-r from-neutralBg via-white to-neutralBg border-b border-actionAlt/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
            {t('title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          <Button
            variant={selectedCategory === "All" ? "default" : "outline"}
            onClick={() => onCategorySelect("All")}
            className={`h-auto p-6 flex flex-col items-center gap-3 transition-all duration-300 ${
              selectedCategory === "All"
                ? "bg-actionAlt text-white shadow-lg hover:shadow-xl hover:shadow-actionAlt/30 transform hover:scale-105 border-0"
                : "hover:bg-actionAlt/5 hover:border-actionAlt border-actionAlt/30 text-actionAlt hover:shadow-md hover:shadow-actionAlt/20"
            }`}
          >
            <span className="text-2xl">🔍</span>
            <div className="text-center">
              <div className="font-semibold">{t('all.title')}</div>
              <div className="text-xs opacity-80">{t('all.description')}</div>
            </div>
          </Button>

          {categories.map((category, index) => {
            const colorVariants = [
              { 
                selected: "bg-primary text-white shadow-lg hover:shadow-xl hover:shadow-primary/30",
                unselected: "hover:bg-primary/5 hover:border-primary border-primary/30 text-primary hover:shadow-md hover:shadow-primary/20"
              },
              { 
                selected: "bg-action text-white shadow-lg hover:shadow-xl hover:shadow-action/30",
                unselected: "hover:bg-action/5 hover:border-action border-action/30 text-action hover:shadow-md hover:shadow-action/20"
              },
              { 
                selected: "bg-gold text-white shadow-lg hover:shadow-xl hover:shadow-gold/30",
                unselected: "hover:bg-gold/5 hover:border-gold border-gold/30 text-gold hover:shadow-md hover:shadow-gold/20"
              },
              { 
                selected: "bg-actionAlt text-white shadow-lg hover:shadow-xl hover:shadow-actionAlt/30",
                unselected: "hover:bg-actionAlt/5 hover:border-actionAlt border-actionAlt/30 text-actionAlt hover:shadow-md hover:shadow-actionAlt/20"
              }
            ];
            
            const variant = colorVariants[index % colorVariants.length];
            
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
              >
                <Button
                  variant={selectedCategory === category.name ? "default" : "outline"}
                  onClick={() => onCategorySelect(category.name)}
                  className={`w-full h-auto p-6 flex flex-col items-center gap-3 transition-all duration-300 border-0 ${
                    selectedCategory === category.name
                      ? `${variant.selected} transform hover:scale-105`
                      : variant.unselected
                  }`}
                >
                  <span className="text-2xl">{category.icon}</span>
                  <div className="text-center">
                    <div className="font-semibold">{t(`${category.name.toLowerCase()}.title`)}</div>
                    <div className="text-xs opacity-80">{t(`${category.name.toLowerCase()}.description`)}</div>
                  </div>
                </Button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
