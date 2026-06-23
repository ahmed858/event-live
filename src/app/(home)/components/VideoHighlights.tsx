"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  conference1,
  conference1_img,
  corporate1,
  corporate1_img,
  employee1,
  employee1_img,
  Exhibitions1,
  Exhibitions1_img,
  festival1,
  festival1_img,
  FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
  INTERNATIONAL_BOOK_FAIR_WITH_VISITORS_AND_DISPLAYS,
  national1,
  national1_img,
  opening1,
  opening1_img,
  PLACEHOLDER_SVG,
  QIDDIYA_PROJECT_OPENING_CEREMONY_WITH_FIREWORKS,
  RIYADH_SEASON_FESTIVAL_WITH_LIGHTS_AND_ENTERTAINME,
} from "@/Constants";
import { useLocale, useTranslation } from "@/hooks/useTranslation";

const VideoHighlights = () => {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const videoRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const videos = [
    {
      id: 1,
      title: t("videoHighlights.videos.Exhibitions.title"),
      thumbnail: Exhibitions1_img,
      videoUrl: Exhibitions1,
    },
    {
      id: 2,
      title: t("videoHighlights.videos.employee.title"),
      thumbnail:  employee1_img ,
      videoUrl:employee1 ,
    },
    {
      id: 3,
      title: t("videoHighlights.videos.corporate.title"),
      thumbnail: corporate1_img,
      videoUrl: corporate1,
    },
    {
      id: 4,
      title: t("videoHighlights.videos.conference.title"),
      thumbnail: conference1_img,
      videoUrl: conference1,
    },
    {
      id: 5,
      title: t("videoHighlights.videos.openings.title"),
      thumbnail: opening1_img,
      videoUrl: opening1,
    },
    {
      id: 6,
      title: t("videoHighlights.videos.national.title"),
      thumbnail: national1_img,
      videoUrl: national1,
    },
    {
      id: 7,
      title: t("videoHighlights.videos.festival.title"),
      thumbnail: festival1_img,
      videoUrl: festival1,
    },
  ];

  const handleSlideChange = (swiper) => {
    const newIndex = swiper.realIndex;
    setActiveIndex(newIndex);

    // وقف كل الفيديوهات
    videoRefs.current.forEach((v) => {
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    });

    // شغل الفيديو الجديد
    const currentVideo = videoRefs.current[newIndex];
    if (currentVideo) {
      currentVideo.play().catch(() => {});
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* العنوان */}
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

        {/* الـ Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.2,
                centeredSlides: true,
              },
              1024: {
                slidesPerView: 2.5,
                centeredSlides: true,
              },
            }}
            className="video-highlights-swiper"
            dir={locale || "ltr"}
            onSlideChange={handleSlideChange}
            onInit={handleSlideChange}
          >
            {videos.map((video, index) => (
              <SwiperSlide key={video.id}>
                <div
                  className={`relative mb-5 rounded-xl overflow-hidden shadow-lg transition-all duration-500 ${
                    index === activeIndex ? "scale-105 z-20" : "scale-90 opacity-70"
                  }`}
                >
                  <div className="aspect-video relative overflow-hidden">
                    {/* الفيديو */}
                    <video
                      ref={(el) => (videoRefs.current[index] = el)}
                      className="absolute inset-0 w-full h-full object-cover"
                      muted
                      loop
                      preload="none"
                      poster={video.thumbnail || PLACEHOLDER_SVG}
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                    </video>
                  </div>

                  {/* العنوان */}
                  <div className="p-4 bg-white text-center">
                    <h3 className="font-bold text-primary">{video.title}</h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* أزرار التنقل */}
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
