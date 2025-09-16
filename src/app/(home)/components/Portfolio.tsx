"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, ZoomIn } from "lucide-react";
import {
  CORPORATE_EVENT_OPENING_CEREMONY_WITH_EXECUTIVES_A,
  MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
  PLACEHOLDER_SVG,
  PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
  PROFESSIONAL_BUSINESS_CONFERENCE_WITH_SPEAKERS_AND,
  SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
  TRADITIONAL_SAUDI_CULTURAL_FESTIVAL_WITH_PERFORMER,
} from "@/Constants";
import { useTranslation } from "@/hooks/useTranslation";

const Portfolio = () => {
  const {t} = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState(
    t("portfolio.categories.all")
  );
  const [selectedItem, setSelectedItem] = useState(null);

  const categories = [
    t("portfolio.categories.all"),
    t("portfolio.categories.exhibitions"),
    t("portfolio.categories.festivals"),
    t("portfolio.categories.conferences"),
    t("portfolio.categories.corporate"),
    t("portfolio.categories.realestate"),
  ];

  const portfolioItems = [
    {
      id: 1,
      title: t("portfolio.items.bookFair.title"),
      category: t("portfolio.categories.exhibitions"),
      type: "image",
      thumbnail: PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
      fullImage: PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
    },
    {
      id: 2,
      title: t("portfolio.items.culturalFestival.title"),
      category: t("portfolio.categories.festivals"),
      type: "video",
      thumbnail: TRADITIONAL_SAUDI_CULTURAL_FESTIVAL_WITH_PERFORMER,
      videoUrl: "https://example.com/video1.mp4",
    },
    {
      id: 3,
      title: t("portfolio.items.fintechConference.title"),
      category: t("portfolio.categories.conferences"),
      type: "image",
      thumbnail: PROFESSIONAL_BUSINESS_CONFERENCE_WITH_SPEAKERS_AND,
      fullImage: PROFESSIONAL_BUSINESS_CONFERENCE_WITH_SPEAKERS_AND,
    },
    {
      id: 4,
      title: t("portfolio.items.aramcoOpening.title"),
      category: t("portfolio.categories.corporate"),
      type: "video",
      thumbnail: CORPORATE_EVENT_OPENING_CEREMONY_WITH_EXECUTIVES_A,
      videoUrl: "https://example.com/video2.mp4",
    },
    {
      id: 5,
      title: t("portfolio.items.neomProject.title"),
      category: t("portfolio.categories.realestate"),
      type: "image",
      thumbnail: MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
      fullImage: MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
    },
    {
      id: 6,
      title: t("portfolio.items.shoppingFestival.title"),
      category: t("portfolio.categories.festivals"),
      type: "image",
      thumbnail: SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
      fullImage: SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
    },
  ];

  const filteredItems =
    selectedCategory === t("portfolio.categories.all")
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            {t("portfolio.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("portfolio.description")}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-action text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.thumbnail || PLACEHOLDER_SVG}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white font-bold text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-200 text-sm">{item.category}</p>
                  </div>

                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    {item.type === "video" ? (
                      <Play size={48} className="text-white opacity-80" />
                    ) : (
                      <ZoomIn size={48} className="text-white opacity-80" />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-300"
                >
                  <X size={32} />
                </button>

                {selectedItem.type === "video" ? (
                  <video
                    controls
                    autoPlay
                    className="w-full h-auto rounded-lg"
                    src={selectedItem.videoUrl}
                  />
                ) : (
                  <img
                    src={selectedItem.fullImage || PLACEHOLDER_SVG}
                    alt={selectedItem.title}
                    className="w-full h-auto rounded-lg"
                  />
                )}

                <div className="mt-4 text-center">
                  <h3 className="text-white text-xl font-bold mb-2">
                    {selectedItem.title}
                  </h3>
                  <p className="text-gray-300">{selectedItem.category}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
