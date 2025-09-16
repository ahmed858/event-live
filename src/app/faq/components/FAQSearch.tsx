"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

interface FAQSearchProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  resultCount: number;
}

export const FAQSearch = ({ searchTerm, onSearchChange, resultCount }: FAQSearchProps) => {
  const { t } = useTranslation('faq.search');

  return (
    <section className="py-8 bg-gradient-to-r from-white via-neutralBg/30 to-white border-b border-actionAlt/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-actionAlt/60 w-5 h-5 group-focus-within:text-actionAlt transition-colors duration-200" />
            <Input
              placeholder={t('placeholder')}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-12 pr-12 py-4 text-lg border-actionAlt/20 focus:border-actionAlt focus:ring-2 focus:ring-actionAlt/20 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md hover:shadow-actionAlt/10 focus:shadow-lg focus:shadow-actionAlt/20 transition-all duration-300"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onSearchChange("")}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-action hover:bg-action/10 rounded-lg transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
          
          {searchTerm && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center"
            >
              <div className="inline-flex items-center gap-2 bg-neutralBg/50 backdrop-blur-sm px-4 py-2 rounded-full border border-actionAlt/20">
                <p className="text-sm text-gray-600">
                  {t('results', { count: resultCount, term: searchTerm })}
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
