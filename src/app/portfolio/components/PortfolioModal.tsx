"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Users, Camera, Video, Monitor, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PLACEHOLDER_SVG } from "@/Constants";
import { PortfolioItem } from "../types";
import { useTranslation } from "@/hooks/useTranslation";

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const getServiceIcon = (service: string) => {
  if (service.toLowerCase().includes("video")) return <Video className="w-4 h-4" />;
  if (service.toLowerCase().includes("photo")) return <Camera className="w-4 h-4" />;
  if (service.toLowerCase().includes("stream")) return <Monitor className="w-4 h-4" />;
  return <Camera className="w-4 h-4" />;
};

export const PortfolioModal = ({ item, onClose }: PortfolioModalProps) => {
  const { t } = useTranslation('portfolio');

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative max-w-6xl max-h-[90vh] w-full overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="relative p-6 bg-gradient-to-br from-primary to-primary/90">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white hover:text-gold transition-colors duration-300 p-2 hover:bg-white/10 rounded-full group"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
              
              <div className="pr-16">
                <motion.h2 
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {item.title}
                </motion.h2>
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Badge className={`${
                    item.category === "Festivals" ? "bg-action" :
                    item.category === "Corporate" ? "bg-primary" :
                    item.category === "Real Estate" ? "bg-gold" :
                    "bg-actionAlt"
                  } text-white border-0`}>
                    {item.category}
                  </Badge>
                  {item.featured && (
                    <Badge className="bg-gold text-primary border-0">
                      ⭐ Featured Project
                    </Badge>
                  )}
                </motion.div>
              </div>
            </div>

            {/* Content */}
            <div className="grid md:grid-cols-2 gap-8 p-6">
              {/* Media */}
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="relative rounded-xl overflow-hidden group">
                  {item.type === "video" || item.type === "livestream" ? (
                    <div className="aspect-video bg-neutralBg flex items-center justify-center rounded-xl border-2 border-dashed border-primary/30">
                      <div className="text-center">
                        <div className="bg-primary/10 p-4 rounded-full mb-4 mx-auto w-fit">
                          <Play className="w-16 h-16 text-primary" />
                        </div>
                        <p className="text-primary font-medium text-lg">{t('modal.videoPreview')}</p>
                        <p className="text-sm text-gray-500">{t('modal.clickToPlay')} {item.type}</p>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.fullImage || item.thumbnail || PLACEHOLDER_SVG}
                      alt={item.title}
                      className="w-full h-auto rounded-xl group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
              </motion.div>

              {/* Details */}
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div>
                  <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
                    📋 {t('modal.projectDetails')}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {item.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-neutralBg p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <Calendar className="w-4 h-4 text-gold" />
                      <span className="font-medium">{t('modal.eventDate')}</span>
                    </div>
                    <p className="font-semibold text-primary">{item.date}</p>
                  </div>
                  
                  <div className="bg-neutralBg p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <MapPin className="w-4 h-4 text-gold" />
                      <span className="font-medium">{t('modal.location')}</span>
                    </div>
                    <p className="font-semibold text-primary">{item.location}</p>
                  </div>
                  
                  {item.attendees && (
                    <div className="bg-neutralBg p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Users className="w-4 h-4 text-gold" />
                        <span className="font-medium">{t('modal.attendees')}</span>
                      </div>
                      <p className="font-semibold text-primary">{item.attendees}</p>
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                    🎥 {t('modal.servicesProvided')}
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {item.services.map((service, idx) => (
                      <motion.div 
                        key={idx} 
                        className="flex items-center gap-3 p-3 bg-neutralBg rounded-lg border border-primary/10 hover:border-primary/30 transition-colors duration-200"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + idx * 0.1 }}
                      >
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {getServiceIcon(service)}
                        </div>
                        <span className="font-medium text-primary">{service}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-primary mb-3 flex items-center gap-2">
                    🏷️ Project Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 + idx * 0.05 }}
                      >
                        <Badge 
                          variant="secondary" 
                          className="bg-primary/10 text-primary border border-primary/20 hover:border-primary/40 transition-colors duration-200"
                        >
                          {tag}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
