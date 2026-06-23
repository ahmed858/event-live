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
  client1 ,
client2 ,
client3 ,
client4 ,
client5 ,
client6 ,
client7 ,
client8 ,
client9 ,
client10,
client11,
client12,
client13,
client14,
client15,
client16,
client17,
client18,
client19,
client20,
client21,
feedback1 ,
feedback2 ,
feedback3 ,
feedback4 ,
feedback5 ,
feedback6 ,
feedback7 ,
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
    avatar:  feedback1,
  },
  {
    id: 2,
    name: t("testimonials.clients.fatima.name"),
    position: t("testimonials.clients.fatima.position"),
    content: t("testimonials.clients.fatima.content"),
    rating: 5,
    avatar: feedback2,
  },
  {
    id: 3,
    name: t("testimonials.clients.khalid.name"),
    position: t("testimonials.clients.khalid.position"),
    content: t("testimonials.clients.khalid.content"),
    rating: 5,
    avatar: feedback3,
  },
  {
    id: 4,
    name: t("testimonials.clients.nora.name"),
    position: t("testimonials.clients.nora.position"),
    content: t("testimonials.clients.nora.content"),
    rating: 5,
    avatar: feedback4,
  },
  {
    id: 5,
    name: t("testimonials.clients.sara.name"),
    position: t("testimonials.clients.sara.position"),
    content: t("testimonials.clients.sara.content"),
    rating: 5,
    avatar: feedback5,
  },
  {
    id: 6,
    name: t("testimonials.clients.ali.name"),
    position: t("testimonials.clients.ali.position"),
    content: t("testimonials.clients.ali.content"),
    rating: 5,
    avatar: feedback6,
  },
  {
    id: 7,
    name: t("testimonials.clients.mona.name"),
    position: t("testimonials.clients.mona.position"),
    content: t("testimonials.clients.mona.content"),
    rating: 5,
    avatar: feedback7,
  },
];


  const clients = [
         {name:"1 ", logo: client1  }, 
         {name:"2 ", logo: client2  }, 
         {name:"3 ", logo: client3  }, 
         {name:"4 ", logo: client4  }, 
         {name:"5 ", logo: client5  }, 
         {name:"6 ", logo: client6  }, 
         {name:"7 ", logo: client7  }, 
         {name:"8 ", logo: client8  }, 
         {name:"9 ", logo: client9  }, 
         {name:"10", logo: client10 }, 
         {name:"11", logo: client11 }, 
         {name:"12", logo: client12 }, 
         {name:"13", logo: client13 }, 
         {name:"14", logo: client14 }, 
         {name:"15", logo: client15 }, 
         {name:"16", logo: client16 }, 
         {name:"17", logo: client17 }, 
         {name:"18", logo: client18 }, 
         {name:"19", logo: client19 }, 
         {name:"20", logo: client20 }, 
         {name:"21", logo: client21 }
     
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
                  
                         <img
                  src={testimonial.avatar} // أو أي feedback ثانية
                  alt={"testimonial"+testimonial.id}
                  className="w-full h-auto object-contain"
/>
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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5  items-center">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className=" hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={client.logo || PLACEHOLDER_SVG}
                  alt={client.name}
                  className="w-full h-30 object-contain"
                />
              </motion.div>
            ))}
          </div>

          {/* Location Info */}
          
          {/*<motion.div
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
          </motion.div>*/}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
