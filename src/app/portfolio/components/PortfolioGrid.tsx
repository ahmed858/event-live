"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PortfolioCard } from "./PortfolioCard";
import { PortfolioItem, ViewMode } from "../types";
import { useTranslation } from "@/hooks/useTranslation";

interface PortfolioGridProps {
  items: PortfolioItem[];
  viewMode: ViewMode;
  onItemClick: (item: PortfolioItem) => void;
}

export const PortfolioGrid = ({ items, viewMode, onItemClick }: PortfolioGridProps) => {
  const { t } = useTranslation('portfolio');

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <div className="text-6xl mb-6">🔍</div>
        <h3 className="text-2xl font-bold text-gray-600 mb-4">{t('noProjectsFound')}</h3>
        <p className="text-gray-500">{t('adjustFilters')}</p>
      </motion.div>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-neutralBg/50">
      <div className="container-custom">
        <motion.div
          layout
          className={`grid gap-8 ${
            viewMode === "grid" 
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "columns-1 md:columns-2 lg:columns-3 xl:columns-4"
          }`}
        >
          <AnimatePresence>
            {items.map((item, index) => (
              <PortfolioCard
                key={item.id}
                item={item}
                index={index}
                viewMode={viewMode}
                onClick={onItemClick}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
