"use client";

import { motion } from "framer-motion";
import { useTranslation } from '@/hooks/useTranslation';
import { Calendar, MapPin, Users, Camera, Video, Monitor, Play, ZoomIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PLACEHOLDER_SVG } from "@/Constants";
import { PortfolioItem, ViewMode } from "../types";

interface PortfolioCardProps {
  item: PortfolioItem;
  index: number;
  viewMode: ViewMode;
  onClick: (item: PortfolioItem) => void;
}

const getServiceIcon = (service: string) => {
  if (service.toLowerCase().includes("video")) return <Video className="w-4 h-4" />;
  if (service.toLowerCase().includes("photo")) return <Camera className="w-4 h-4" />;
  if (service.toLowerCase().includes("stream")) return <Monitor className="w-4 h-4" />;
  return <Camera className="w-4 h-4" />;
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "video": return <Play className="w-5 h-5" />;
    case "livestream": return <Monitor className="w-5 h-5" />;
    default: return <ZoomIn className="w-5 h-5" />;
  }
};

export const PortfolioCard = ({ item, index, viewMode, onClick }: PortfolioCardProps) => {
  const { t } = useTranslation('portfolio');
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group cursor-pointer ${
        viewMode === "masonry" ? "break-inside-avoid mb-8" : ""
      }`}
      onClick={() => onClick(item)}
    >
      <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm hover:bg-white h-full flex flex-col">
        <div className="relative overflow-hidden">
          {item.featured && (
            <Badge className="absolute top-4 left-4 z-10 bg-action text-white shadow-lg">
              ⭐ {t('featured')}
            </Badge>
          )}
          
          <div className={`relative ${
            viewMode === "masonry" 
              ? "aspect-auto" 
              : "aspect-[4/3]"
          } overflow-hidden`}>
            <img
              src={item.thumbnail || PLACEHOLDER_SVG}
              alt={t(`items.${item.title}.title`)}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 border border-white/30 group-hover:scale-110 transition-transform duration-300">
                  {getTypeIcon(item.type)}
                </div>
              </div>
            </div>
          </div>

          {/* Type Badge */}
          <Badge 
            variant="secondary" 
            className={`absolute top-4 right-4 backdrop-blur-sm border ${
              item.type === "video" 
                ? "bg-action/90 text-white border-action" 
                : item.type === "livestream"
                ? "bg-actionAlt/90 text-white border-actionAlt"
                : "bg-primary/90 text-white border-primary"
            }`}
          >
            {item.type === "livestream" ? "Live Stream" : item.type}
          </Badge>
        </div>

        <CardContent className="p-6 flex-1 flex flex-col">
          <div className="mb-4 flex-1">
            <h3 className="text-xl font-bold text-primary mb-2 line-clamp-2 group-hover:text-action transition-colors duration-300 min-h-[3.5rem]">
             {t(`items.${item.title}.title`)}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed min-h-[4rem]">
               {t(`items.${item.title}.description`)}
            </p>
          </div>

          <div className="space-y-3 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              <span>{t(`items.${item.title}.date`)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="line-clamp-1">{t(`items.${item.title}.location`)}</span>
            </div>
            {item.attendees && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gold" />
                <span>{item.attendees}</span>
              </div>
            )}
          </div>

          {/* Services */}
          <div className="mb-3 flex flex-wrap gap-2 min-h-[2rem]">
            {item.services.slice(0, 2).map((service, idx) => (
              <Badge 
                key={idx} 
                variant="outline" 
                className="text-xs border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-200"
              >
                <span className="mr-1">{getServiceIcon(service)}</span>
                {t(`items.${item.title}.services.s${idx}`)}
              </Badge>
            ))}
            {item.services.length > 2 && (
              <Badge variant="outline" className="text-xs border-gray-300 text-gray-500 hover:bg-gray-50">
                +{item.services.length - 2} more
              </Badge>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 min-h-[2rem]">
            {item.tags.slice(0, 3).map((tag, idx) => (
              <span 
                key={idx} 
                className="px-2 py-1 text-xs bg-neutralBg text-gray-600 rounded-full hover:bg-primary/10 hover:text-primary transition-all duration-200"
              >
                {tag}
              </span>
            ))}
            {item.tags.length > 3 && (
              <span className="px-2 py-1 text-xs bg-gray-50 text-gray-400 rounded-full">
                +{item.tags.length - 3}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
