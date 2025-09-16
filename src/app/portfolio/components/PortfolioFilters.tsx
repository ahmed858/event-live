"use client";

import { motion } from "framer-motion";
import { Search, Grid3X3, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/useTranslation";
import { ViewMode, SortBy } from "../types";

interface PortfolioFiltersProps {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortBy: SortBy;
  setSortBy: (sort: SortBy) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export const PortfolioFilters = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode
}: PortfolioFiltersProps) => {
  const { t } = useTranslation('portfolio');
  
  return (
    <section className="py-12 bg-gradient-to-r from-white via-neutralBg to-white border-b border-gray-200">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary/60 w-5 h-5" />
            <Input
              placeholder={t('filters.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3 border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white/80 backdrop-blur-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`transition-all duration-300 shadow-sm ${
                  selectedCategory === category
                    ? "bg-action text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                    : "hover:bg-primary/5 hover:border-primary border-primary/30 text-primary hover:text-primary"
                }`}
              >
                {t(`categories.${category.toLowerCase()}`)}
              </Button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortBy)}>
              <SelectTrigger className="w-32 border-primary/30 focus:border-primary bg-white/80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white/95 backdrop-blur-sm">
                <SelectItem value="newest" className="hover:bg-primary/10">{t('filters.sortOptions.newest')}</SelectItem>
                <SelectItem value="oldest" className="hover:bg-primary/10">{t('filters.sortOptions.oldest')}</SelectItem>
                <SelectItem value="title" className="hover:bg-primary/10">{t('filters.sortOptions.title')}</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border border-primary/30 rounded-lg overflow-hidden bg-white/80 backdrop-blur-sm">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={`rounded-none ${
                  viewMode === "grid" 
                    ? "bg-primary text-white" 
                    : "hover:bg-primary/10 text-primary"
                }`}
                aria-label={t('filters.gridView')}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "masonry" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("masonry")}
                className={`rounded-none ${
                  viewMode === "masonry" 
                    ? "bg-primary text-white" 
                    : "hover:bg-primary/10 text-primary"
                }`}
                aria-label={t('filters.masonryView')}
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
