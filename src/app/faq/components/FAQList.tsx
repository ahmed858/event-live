"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FAQItem } from "../types";
import { useTranslation } from "@/hooks/useTranslation";

interface FAQListProps {
  items: FAQItem[];
  searchTerm: string;
}

interface AnimatedAccordionItemProps {
  item: FAQItem;
  index: number;
  searchTerm: string;
  isOpen: boolean;
  onToggle: () => void;
}

const AnimatedAccordionItem = ({ 
  item, 
  index, 
  searchTerm, 
  isOpen, 
  onToggle 
}: AnimatedAccordionItemProps) => {
  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-gold/30 text-primary rounded px-1">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="mb-4"
    >
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-0 overflow-hidden">
        {/* Question Header */}
        <motion.button
          onClick={onToggle}
          className="w-full px-6 py-4 text-left hover:bg-neutralBg/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/20"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge 
                  variant="outline" 
                  className="bg-primary/10 text-primary border-primary/30 text-xs"
                >
                  {item.category}
                </Badge>
                <span className="text-sm text-gray-500">#{item.id}</span>
              </div>
              <h3 className="text-lg font-semibold text-primary leading-relaxed text-left">
                {highlightText(item.question, searchTerm)}
              </h3>
            </div>
            
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="flex-shrink-0"
            >
              <div className={`p-2 rounded-full transition-all duration-300 ${
                isOpen 
                  ? "bg-action/10 text-action" 
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              }`}>
                {isOpen ? (
                  <Minus className="w-5 h-5" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
              </div>
            </motion.div>
          </div>
        </motion.button>

        {/* Answer Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: "auto", 
                opacity: 1,
                transition: {
                  height: { duration: 0.6, ease: "easeInOut" },
                  opacity: { duration: 0.4, delay: 0.2 }
                }
              }}
              exit={{ 
                height: 0, 
                opacity: 0,
                transition: {
                  height: { duration: 0.4, ease: "easeInOut" },
                  opacity: { duration: 0.2 }
                }
              }}
              className="overflow-hidden"
            >
              <motion.div
                initial={{ y: -10 }}
                animate={{ 
                  y: 0,
                  transition: { duration: 0.4, delay: 0.3 }
                }}
                exit={{ y: -10 }}
                className="px-6 pb-6"
              >
                <div className="pt-4 border-t border-gray-100">
                  <motion.div
                    initial={{ scale: 0.98 }}
                    animate={{ 
                      scale: 1,
                      transition: { duration: 0.3, delay: 0.4 }
                    }}
                    className="prose prose-sm max-w-none"
                  >
                    <div className="bg-gradient-to-r from-neutralBg/50 to-primary/5 rounded-lg p-4">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line m-0">
                        {highlightText(item.answer, searchTerm)}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export const FAQList = ({ items, searchTerm }: FAQListProps) => {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());
  const { t } = useTranslation('faq.list');
  const { t: tNoResults } = useTranslation('faq.search.noResults');
  const { tRaw } = useTranslation('faq');

  // Get FAQ data from translations
  const getFAQsByCategory = () => {
    try {
      const general = tRaw('list.questions.general') || [];
      const services = tRaw('list.questions.services') || [];
      const technical = tRaw('list.questions.technical') || [];
      const pricing = tRaw('list.questions.pricing') || [];
      
      // Ensure we got arrays
      const generalArray = Array.isArray(general) ? general : [];
      const servicesArray = Array.isArray(services) ? services : [];
      const technicalArray = Array.isArray(technical) ? technical : [];
      const pricingArray = Array.isArray(pricing) ? pricing : [];
      
      return [
        ...generalArray.map((item: any, index: number) => ({ ...item, id: index + 1, category: 'general' })),
        ...servicesArray.map((item: any, index: number) => ({ ...item, id: index + 100, category: 'services' })),
        ...technicalArray.map((item: any, index: number) => ({ ...item, id: index + 200, category: 'technical' })),
        ...pricingArray.map((item: any, index: number) => ({ ...item, id: index + 300, category: 'pricing' }))
      ];
    } catch (error) {
      console.warn('FAQ translations not found, falling back to provided items');
      return items;
    }
  };

  const translatedFAQs = getFAQsByCategory();
  const faqsToShow = translatedFAQs.length > 0 ? translatedFAQs : items;

  const toggleItem = (id: number) => {
    setOpenItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  if (faqsToShow.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-6xl mb-6"
        >
          🔍
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-600 mb-4">{tNoResults('title')}</h3>
        <p className="text-gray-500">{tNoResults('description')}</p>
      </motion.div>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-neutralBg/50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              {searchTerm ? t('searchTitle', { count: faqsToShow.length }) : t('title')}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {searchTerm 
                ? t('searchSubtitle', { count: faqsToShow.length, term: searchTerm })
                : t('subtitle')
              }
            </p>
          </motion.div>

          <div className="space-y-0">
            {faqsToShow.map((item, index) => (
              <AnimatedAccordionItem
                key={item.id}
                item={item}
                index={index}
                searchTerm={searchTerm}
                isOpen={openItems.has(item.id)}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-12 text-center"
          >
            <div className="bg-neutralBg rounded-xl p-6 shadow-lg border border-primary/10">
              <p className="text-gray-600 mb-4">
                {t('bulkActions')}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  onClick={() => setOpenItems(new Set(items.map(item => item.id)))}
                  className="px-6 py-2 bg-actionAlt hover:bg-actionAlt/90 text-white rounded-lg shadow-md hover:shadow-lg hover:shadow-actionAlt/30 transition-all duration-300 transform hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('expandAll')}
                </motion.button>
                <motion.button
                  onClick={() => setOpenItems(new Set())}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('collapseAll')}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
