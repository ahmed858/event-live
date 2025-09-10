import {
  CORPORATE_EVENT_OPENING_CEREMONY_WITH_EXECUTIVES_A,
  FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
  INTERNATIONAL_BOOK_FAIR_WITH_VISITORS_AND_DISPLAYS,
  MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
  PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
  PROFESSIONAL_BUSINESS_CONFERENCE_WITH_SPEAKERS_AND,
  PROFESSIONAL_EVENT_PHOTOGRAPHY_SETUP_WITH_CAMERAS,
  QIDDIYA_PROJECT_OPENING_CEREMONY_WITH_FIREWORKS,
  RIYADH_SEASON_FESTIVAL_WITH_LIGHTS_AND_ENTERTAINME,
  SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
  TRADITIONAL_SAUDI_CULTURAL_FESTIVAL_WITH_PERFORMER,
} from "@/Constants";
import { PortfolioItem } from "./types";

// Portfolio data now uses translation keys instead of hardcoded text
// These keys correspond to the portfolio.items section in locale files

// Category keys for translation
export const categoryKeys = [
  "all",
  "exhibitions",
  "festivals",
  "conferences",
  "corporate",
  "realestate",
  "nationalevents",
];

// Portfolio items with translation keys
// Each item references translation keys from portfolio.items in locale files
export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "bookFair", // Translation key for portfolio.items.bookFair.title
    category: "exhibitions",
    type: "image",
    thumbnail: PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
    fullImage: PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
    description: "bookFair", // Translation key for portfolio.items.bookFair.description
    date: "bookFair", // Translation key for portfolio.items.bookFair.date
    location: "bookFair", // Translation key for portfolio.items.bookFair.location
    attendees: "500,000+ visitors",
    services: ["bookFair"], // Translation key for portfolio.items.bookFair.services
    tags: ["Books", "Culture", "Education", "International"],
    featured: true,
  },
  {
    id: 2,
    title: "culturalFestival", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: TRADITIONAL_SAUDI_CULTURAL_FESTIVAL_WITH_PERFORMER,
    videoUrl: "https://example.com/video1.mp4",
    description: "culturalFestival",
    date: "culturalFestival",
    location: "culturalFestival",
    attendees: "2M+ visitors",
    services: ["culturalFestival"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },
  {
    id: 3,
    title: "fintechConference", // Translation key
    category: "conferences",
    type: "livestream",
    thumbnail: FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
    fullImage: FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
    description: "fintechConference",
    date: "fintechConference",
    location: "fintechConference",
    attendees: "6,000+ delegates",
    services: ["fintechConference"],
    tags: ["Investment", "Technology", "Global", "Business"],
  },
  {
    id: 4,
    title: "aramcoOpening", // Translation key
    category: "corporate",
    type: "video",
    thumbnail: CORPORATE_EVENT_OPENING_CEREMONY_WITH_EXECUTIVES_A,
    videoUrl: "https://example.com/video2.mp4",
    description: "aramcoOpening",
    date: "aramcoOpening",
    location: "aramcoOpening",
    attendees: "1,500+ executives",
    services: ["aramcoOpening"],
    tags: ["Corporate", "Oil & Gas", "Opening", "Executive"],
  },
  {
    id: 5,
    title: "neomProject", // Translation key
    category: "realestate",
    type: "image",
    thumbnail: MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
    fullImage: MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
    description: "neomProject",
    date: "neomProject",
    location: "neomProject",
    services: ["neomProject"],
    tags: ["Real Estate", "Architecture", "Luxury", "NEOM", "Future"],
  },
  {
    id: 6,
    title: "shoppingFestival", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: RIYADH_SEASON_FESTIVAL_WITH_LIGHTS_AND_ENTERTAINME,
    videoUrl: "https://example.com/video3.mp4",
    description: "shoppingFestival",
    date: "shoppingFestival",
    location: "shoppingFestival",
    attendees: "5M+ visitors",
    services: ["shoppingFestival"],
    tags: ["Entertainment", "Music", "Concerts", "Festival"],
    featured: true,
  },
  {
    id: 7,
    title: "Qiddiya Project Opening Ceremony",
    category: "nationalevents",
    type: "video",
    thumbnail: QIDDIYA_PROJECT_OPENING_CEREMONY_WITH_FIREWORKS,
    videoUrl: "https://example.com/video4.mp4",
    description:
      "Historic opening ceremony of Saudi Arabia's entertainment capital with spectacular fireworks and cultural performances.",
    date: "September 2024",
    location: "Qiddiya, Riyadh",
    attendees: "10,000+ guests",
    services: ["Cinematic Video", "Fireworks Photography", "VIP Coverage"],
    tags: ["National", "Entertainment", "Historic", "Qiddiya"],
  },
  {
    id: 8,
    title: "International Shopping Festival",
    category: "festivals",
    type: "image",
    thumbnail: SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
    fullImage: SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
    description:
      "Vibrant photography capturing the energy and excitement of Riyadh's international shopping festival.",
    date: "June 2024",
    location: "Riyadh Mall District",
    attendees: "3M+ shoppers",
    services: ["Event Photography", "Brand Photography", "Social Media"],
    tags: ["Shopping", "Retail", "Festival", "Fashion"],
  },
  {
    id: 9,
    title: "Professional Event Setup Documentation",
    category: "corporate",
    type: "image",
    thumbnail: PROFESSIONAL_EVENT_PHOTOGRAPHY_SETUP_WITH_CAMERAS,
    fullImage: PROFESSIONAL_EVENT_PHOTOGRAPHY_SETUP_WITH_CAMERAS,
    description:
      "Behind-the-scenes documentation of our professional event photography setup and equipment.",
    date: "Ongoing",
    location: "Various Locations",
    services: [
      "BTS Photography",
      "Equipment Documentation",
      "Process Documentation",
    ],
    tags: ["Behind the Scenes", "Professional", "Equipment", "Setup"],
  },
];
