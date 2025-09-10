import { FAQItem, FAQCategory } from "./types";

export const faqCategories: FAQCategory[] = [
  {
    name: "General",
    icon: "❓",
    description: "Basic questions about our services",
  },
  {
    name: "Services",
    icon: "🎥",
    description: "Photography and videography services",
  },
  {
    name: "Pricing",
    icon: "💰",
    description: "Pricing and payment information",
  },
  {
    name: "Booking",
    icon: "📅",
    description: "Event booking and scheduling",
  },
  {
    name: "Technical",
    icon: "⚙️",
    description: "Equipment and technical specifications",
  },
];

export const faqItems: FAQItem[] = [
  // General Questions
  {
    id: 1,
    question: "What is EventLive and what services do you offer?",
    answer:
      "EventLive is a professional event documentation company based in Riyadh, Saudi Arabia. We specialize in photography, videography, and live streaming services for various events including exhibitions, festivals, conferences, corporate events, and real estate photography. We serve clients across all regions of Saudi Arabia.",
    category: "General",
  },
  {
    id: 2,
    question: "Which regions do you serve in Saudi Arabia?",
    answer:
      "While we're based in Riyadh, our professional team travels throughout Saudi Arabia to document events. We serve all major cities including Jeddah, Dammam, Khobar, Mecca, Medina, Taif, and other regions across the Kingdom.",
    category: "General",
  },
  {
    id: 3,
    question: "How experienced is your team?",
    answer:
      "Our team has over 5+ years of experience in professional event documentation. We have successfully covered 500+ events and maintain a 98% client satisfaction rate. Our photographers and videographers are certified professionals with expertise in various event types.",
    category: "General",
  },

  // Services Questions
  {
    id: 4,
    question: "What types of events do you cover?",
    answer:
      "We cover a wide range of events including: Exhibitions and trade shows, Cultural and entertainment festivals, Business conferences and seminars, Corporate events and openings, Real estate photography, National and government events, Product launches and advertising shoots, and Social events and celebrations.",
    category: "Services",
  },
  {
    id: 5,
    question: "Do you offer live streaming services?",
    answer:
      "Yes, we provide professional live streaming services with multi-camera setups, high-quality audio, and real-time broadcasting capabilities. We can stream to various platforms including YouTube, Facebook, Zoom, and custom streaming solutions based on your requirements.",
    category: "Services",
  },
  {
    id: 6,
    question: "What's included in your photography packages?",
    answer:
      "Our photography packages include: High-resolution digital images, Professional editing and color correction, Online gallery for easy sharing, Print-ready files, and Drone/aerial photography (when applicable). We also offer same-day editing for urgent deliveries.",
    category: "Services",
  },
  {
    id: 7,
    question: "Do you provide video editing services?",
    answer:
      "Absolutely! We provide comprehensive video editing services including: 4K video production, Professional color grading, Audio enhancement, Motion graphics and titles, Highlight reels and promotional videos, and Full-length documentary-style coverage.",
    category: "Services",
  },

  // Pricing Questions
  {
    id: 8,
    question: "How do you structure your pricing?",
    answer:
      "Our pricing is customized based on several factors: Event duration and complexity, Number of photographers/videographers required, Travel distance from Riyadh, Equipment needs (drones, specialized cameras), Post-production requirements, and Delivery timeline. Contact us for a detailed quote tailored to your specific event.",
    category: "Pricing",
  },
  {
    id: 9,
    question: "Do you offer package deals for multiple events?",
    answer:
      "Yes, we offer discounted rates for clients booking multiple events or long-term partnerships. Corporate clients and event management companies can benefit from our loyalty programs and volume discounts. Contact us to discuss your specific needs.",
    category: "Pricing",
  },
  {
    id: 10,
    question: "What payment methods do you accept?",
    answer:
      "We accept various payment methods including: Bank transfers, Credit/debit cards, Cash payments, and Installment plans for large events. A 50% deposit is typically required to secure your booking, with the balance due upon delivery.",
    category: "Pricing",
  },

  // Booking Questions
  {
    id: 11,
    question: "How far in advance should I book your services?",
    answer:
      "We recommend booking at least 2-4 weeks in advance for regular events. For major conferences, festivals, or events requiring extensive planning, we suggest booking 2-3 months ahead. However, we can accommodate last-minute requests based on availability.",
    category: "Booking",
  },
  {
    id: 12,
    question: "What information do you need when booking?",
    answer:
      "When booking, please provide: Event date, time, and duration, Event location and venue details, Type of event and expected attendance, Specific requirements (photography, video, live streaming), Any special requests or VIP coverage needs, and Contact information for event coordination.",
    category: "Booking",
  },
  {
    id: 13,
    question: "Can I modify or cancel my booking?",
    answer:
      "Yes, modifications can be made up to 48 hours before the event without additional charges. Cancellations made 7+ days in advance receive a full refund minus processing fees. Cancellations within 48 hours are subject to a 50% cancellation fee due to crew allocation and preparation costs.",
    category: "Booking",
  },
  {
    id: 14,
    question: "Do you provide event consultation services?",
    answer:
      "Yes, we offer free consultation services to help plan your event coverage. Our team can advise on optimal camera placement, lighting considerations, timeline planning, and creative suggestions to ensure the best possible documentation of your event.",
    category: "Booking",
  },

  // Technical Questions
  {
    id: 15,
    question: "What equipment do you use?",
    answer:
      "We use professional-grade equipment including: Canon and Sony mirrorless cameras, 4K video cameras and cinema lenses, Professional lighting equipment, Wireless audio systems, DJI drones for aerial coverage, Live streaming equipment, and Backup equipment for all critical shoots.",
    category: "Technical",
  },
  {
    id: 16,
    question: "How do you deliver the final content?",
    answer:
      "We provide multiple delivery options: Online galleries with download links, USB drives or external hard drives, Cloud storage links (Google Drive, Dropbox), Direct FTP upload to your servers, and Physical prints (when requested). All content is delivered in high resolution with web-optimized versions available.",
    category: "Technical",
  },
  {
    id: 17,
    question: "What's your typical turnaround time?",
    answer:
      "Standard turnaround times are: Photography: 3-7 business days, Video highlights: 7-14 business days, Full video production: 14-21 business days, Live streaming: Immediate (real-time), and Rush orders: 24-48 hours (additional fees apply).",
    category: "Technical",
  },
  {
    id: 18,
    question: "Do you provide backup and data security?",
    answer:
      "Yes, we take data security seriously. All content is: Backed up to multiple storage devices during events, Stored on secure cloud servers, Maintained for 30 days after delivery, and Protected with encryption for sensitive corporate events. We also carry comprehensive insurance for equipment and data protection.",
    category: "Technical",
  },
];
