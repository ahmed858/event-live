"use client";

import { useState, useMemo } from "react";
import { useTranslation } from '@/hooks/useTranslation';
import { FAQItem } from "./types";
import { faqCategories } from "./data";
import {
  FAQHeader,
  FAQCategories,
  FAQSearch,
  FAQList,
  FAQContactCTA
} from "./components";

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { t, tRaw } = useTranslation('faq');

  // Get FAQ data from translations
  const getFAQsByCategory = () => {
    try {
      const general = tRaw('list.questions.general') || [];
      const services = tRaw('list.questions.services') || [];
      const technical = tRaw('list.questions.technical') || [];
      const pricing = tRaw('list.questions.pricing') || [];
      
      return [
        ...general.map((item: any, index: number) => ({ ...item, id: index + 1, category: 'general' })),
        ...services.map((item: any, index: number) => ({ ...item, id: index + 100, category: 'services' })),
        ...technical.map((item: any, index: number) => ({ ...item, id: index + 200, category: 'technical' })),
        ...pricing.map((item: any, index: number) => ({ ...item, id: index + 300, category: 'pricing' }))
      ];
    } catch (error) {
      console.warn('FAQ translations not found');
      return [];
    }
  };

  const allFAQs = getFAQsByCategory();

  const filteredItems = useMemo(() => {
    let filtered = allFAQs;
    
    // Filter by category
    if (selectedCategory !== "All") {
      const categoryKey = selectedCategory.toLowerCase();
      filtered = filtered.filter(item => item.category === categoryKey);
    }
    
    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [selectedCategory, searchTerm, allFAQs]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutralBg to-white">
      <FAQHeader />
      
      <FAQCategories
        categories={faqCategories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />
      
      <FAQSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        resultCount={filteredItems.length}
      />
      
      <FAQList
        items={filteredItems}
        searchTerm={searchTerm}
      />
      
      <FAQContactCTA />
    </div>
  );
}
