"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  PLACEHOLDER_SVG,
  PROFESSIONAL_SAUDI_BUSINESSMAN_HEADSHOT,
  PROFESSIONAL_SAUDI_BUSINESSWOMAN_HEADSHOT,
  PROFESSIONAL_SAUDI_EXECUTIVE_HEADSHOT,
  PROFESSIONAL_SAUDI_WOMAN_EXECUTIVE_HEADSHOT,
} from "@/Constants";
import { useTranslation } from "@/hooks/useTranslation";

const Testimonials = () => {
  const {t} = useTranslation();

  const testimonials = [
    {
      id: 1,
      name: t("testimonials.clients.ahmed.name"),
      position: t("testimonials.clients.ahmed.position"),
      content: t("testimonials.clients.ahmed.content"),
      rating: 5,
      avatar: PROFESSIONAL_SAUDI_BUSINESSMAN_HEADSHOT,
    },
    {
      id: 2,
      name: t("testimonials.clients.fatima.name"),
      position: t("testimonials.clients.fatima.position"),
      content: t("testimonials.clients.fatima.content"),
      rating: 5,
      avatar: PROFESSIONAL_SAUDI_BUSINESSWOMAN_HEADSHOT,
    },
    {
      id: 3,
      name: t("testimonials.clients.khalid.name"),
      position: t("testimonials.clients.khalid.position"),
      content: t("testimonials.clients.khalid.content"),
      rating: 5,
      avatar: PROFESSIONAL_SAUDI_EXECUTIVE_HEADSHOT,
    },
    {
      id: 4,
      name: t("testimonials.clients.nora.name"),
      position: t("testimonials.clients.nora.position"),
      content: t("testimonials.clients.nora.content"),
      rating: 5,
      avatar: PROFESSIONAL_SAUDI_WOMAN_EXECUTIVE_HEADSHOT,
    },
  ];

  const clients = [
    { name: "أرامكو", logo: "/placeholder.svg?height=60&width=120" },
    { name: "سابك", logo: "/placeholder.svg?height=60&width=120" },
    { name: "وزارة الثقافة", logo: "/placeholder.svg?height=60&width=120" },
    { name: "هيئة الترفيه", logo: "/placeholder.svg?height=60&width=120" },
    { name: "نيوم", logo: "/placeholder.svg?height=60&width=120" },
    { name: "القدية", logo: "/placeholder.svg?height=60&width=120" },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={20}
        className={index < rating ? "text-gold fill-current" : "text-gray-300"}
      />
    ));
  };

  return (
    <section className="section-padding bg-neutralBg">
      <div className="container-custom">
        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            {t("testimonials.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t("testimonials.description")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20 h-[300px] md:h-[300px] lg:h-[300px] flex"
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={true}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 6000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="testimonials-swiper"
            // style={{ height: "100%" }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="pb-5">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl p-6 shadow-lg mb-5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full w-full"
                  style={{ height: "100%" }}
                >
                  {/* Quote Icon */}
                  <div className="space-y-4">
                    <Quote size={32} className="text-gold" />

                    {/* Content */}
                    <p className="text-gray-600 leading-relaxed text-right">
                      "{testimonial.content}"
                    </p>
                  </div>

                  {/* Author */}
                  <div className="space-y-4">
                    {/* Rating */}
                    <div className="flex justify-end">
                      {renderStars(testimonial.rating)}
                    </div>
                    <div className="flex items-center justify-end gap-4">
                      <div className="text-right mr-4">
                        <h4 className="font-bold text-primary">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {testimonial.position}
                        </p>
                      </div>
                      <img
                        src={testimonial.avatar || PLACEHOLDER_SVG}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Clients Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8">
            {t("testimonials.clients.title")}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={client.logo || PLACEHOLDER_SVG}
                  alt={client.name}
                  className="w-full h-12 object-contain"
                />
              </motion.div>
            ))}
          </div>

          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto"
          >
            <h4 className="text-xl font-bold text-primary mb-2">
              {t("testimonials.location.title")}
            </h4>
            <p className="text-gray-600">
              {t("testimonials.location.description")}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
