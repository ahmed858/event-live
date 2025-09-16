"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Play } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
  INTERNATIONAL_BOOK_FAIR_WITH_VISITORS_AND_DISPLAYS,
  PLACEHOLDER_SVG,
  QIDDIYA_PROJECT_OPENING_CEREMONY_WITH_FIREWORKS,
  RIYADH_SEASON_FESTIVAL_WITH_LIGHTS_AND_ENTERTAINME,
} from "@/Constants";
import { useLocale, useTranslation } from "@/hooks/useTranslation";

const VideoHighlights = () => {
  const {t} = useTranslation();
  const { locale } = useLocale()
  const videoRefs = useRef([]);

  const videos = [
    {
      id: 1,
      title: t("videoHighlights.videos.riyadhSeason.title"),
      thumbnail: RIYADH_SEASON_FESTIVAL_WITH_LIGHTS_AND_ENTERTAINME,
      videoUrl: "https://example.com/video1.mp4",
      duration: "2:30",
    },
    {
      id: 2,
      title: t("videoHighlights.videos.futureInvestment.title"),
      thumbnail: FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
      videoUrl: "https://example.com/video2.mp4",
      duration: "3:15",
    },
    {
      id: 3,
      title: t("videoHighlights.videos.bookFair.title"),
      thumbnail: INTERNATIONAL_BOOK_FAIR_WITH_VISITORS_AND_DISPLAYS,
      videoUrl: "https://example.com/video3.mp4",
      duration: "1:45",
    },
    {
      id: 4,
      title: t("videoHighlights.videos.qiddiyaOpening.title"),
      thumbnail: QIDDIYA_PROJECT_OPENING_CEREMONY_WITH_FIREWORKS,
      videoUrl: "https://example.com/video4.mp4",
      duration: "4:20",
    },
  ];

  const handleVideoPlay = (index) => {
    const video = videoRefs.current[index];
    if (video) {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            {t("videoHighlights.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("videoHighlights.description")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="video-highlights-swiper"
            dir={locale || "ltr"}
          >
            {videos.map((video, index) => (
              <SwiperSlide key={video.id}>
                <div className="relative group mb-5 cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={video.thumbnail || PLACEHOLDER_SVG}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Video Element (hidden, for future implementation) */}
                    <video
                      ref={(el) => (videoRefs.current[index] = el)}
                      className="absolute inset-0 w-full h-full object-cover opacity-0"
                      muted
                      loop
                      preload="none"
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                    </video>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300">
                      {/* Play Button */}
                      <div
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        onClick={() => handleVideoPlay(index)}
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg"
                        >
                          <Play size={24} className="text-primary" />
                        </motion.div>
                      </div>

                      {/* Duration */}
                      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {video.duration}
                      </div>
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="p-4 bg-white">
                    <h3 className="font-bold text-primary group-hover:text-action transition-colors duration-300">
                      {video.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div dir="ltr" className="flex justify-center mt-8 gap-x-4">
            <button className="swiper-button-prev-custom w-12 h-12 bg-primary hover:bg-action text-white rounded-full flex items-center justify-center transition-colors duration-300">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18L9 12L15 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="swiper-button-next-custom w-12 h-12 bg-primary hover:bg-action text-white rounded-full flex items-center justify-center transition-colors duration-300">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 18L15 12L9 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoHighlights;
