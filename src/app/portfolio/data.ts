import {
  video3,
  alraJhi_image,
   CORPORATE_EVENT_OPENING_CEREMONY_WITH_EXECUTIVES_A,
  FUTURE_INVESTMENT_INITIATIVE_CONFERENCE_WITH_SPEAK,
  MODERN_LUXURY_RESIDENTIAL_DEVELOPMENT_AERIAL_PHOTO,
  PROFESSIONAL_BOOK_FAIR_PHOTOGRAPHY_WITH_VISITORS_A,
  PROFESSIONAL_EVENT_PHOTOGRAPHY_SETUP_WITH_CAMERAS,
  QIDDIYA_PROJECT_OPENING_CEREMONY_WITH_FIREWORKS,
  RIYADH_SEASON_FESTIVAL_WITH_LIGHTS_AND_ENTERTAINME,
  SHOPPING_FESTIVAL_WITH_COLORFUL_DECORATIONS_AND_CR,
  TRADITIONAL_SAUDI_CULTURAL_FESTIVAL_WITH_PERFORMER,
  video4,
  Exhibitions1,
  Exhibitions2,
  Exhibitions3,
  festival1,
  festival2,
  festival3,
  festival4,
  festival5,
  national1,
  national2,
  national3,
  opening1,
  opening2,
  opening3,
  opening4,
  opening5,
  opening6,
  conference1,
  conference2,
  corporate1,
  corporate2,
  corporate3,
  employee1,
  Exhibitions1_img,
  Exhibitions2_img,
  Exhibitions3_img,
  festival1_img,
  festival2_img,
  festival3_img,
  festival4_img,
  festival5_img,
  national1_img,
  national2_img,
  national3_img,
  opening1_img,
  opening2_img,
  opening3_img,
  opening4_img,
  opening5_img,
  opening6_img,
  conference1_img,
  conference2_img,
  corporate1_img,
  corporate2_img,
  corporate3_img,
  employee1_img,
   
} from "@/Constants";
import type { PortfolioItem } from "./types";
import { Value } from "@radix-ui/react-select";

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
  "openings",
  'employees'
];
// Portfolio items with translation keys
// Each item references translation keys from portfolio.items in locale files
export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "exhibitions1", // Translation key for portfolio.items.bookFair.title
    category: "exhibitions",
    type: "video",
    thumbnail: Exhibitions1_img,
    src: Exhibitions1,
    description: "exhibitions1", // Translation key for portfolio.items.bookFair.description
    date: "exhibitions1", // Translation key for portfolio.items.bookFair.date
    location: "exhibitions1", // Translation key for portfolio.items.bookFair.location
    services: ["exhibitions1","exhibitions1"], // Translation key for portfolio.items.bookFair.services
    tags: ["Books", "Culture", "Education", "International"],
    featured: true,
  },
  {
    id: 2,
    title: "exhibitions2", // Translation key for portfolio.items.bookFair.title
    category: "exhibitions",
    type: "video",
    thumbnail: Exhibitions2_img,
    src: Exhibitions2,
    description: "bookFair", // Translation key for portfolio.items.bookFair.description
    date: "bookFair", // Translation key for portfolio.items.bookFair.date
    location: "bookFair", // Translation key for portfolio.items.bookFair.location
    
    services: ["bookFair"], // Translation key for portfolio.items.bookFair.services
    tags: ["Books", "Culture", "Education", "International"],
    featured: true,
  },
  {
    id: 3,
    title: "exhibitions3", // Translation key for portfolio.items.bookFair.title
    category: "exhibitions",
    type: "video",
    thumbnail: Exhibitions3_img ,
    src: Exhibitions3,
    description: "bookFair", // Translation key for portfolio.items.bookFair.description
    date: "bookFair", // Translation key for portfolio.items.bookFair.date
    location: "bookFair", // Translation key for portfolio.items.bookFair.location
    
    services: ["bookFair"], // Translation key for portfolio.items.bookFair.services
    tags: ["Books", "Culture", "Education", "International"],
    featured: true,
  },
  {
    id: 4,
    title: "festival1", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: festival1_img,
    src: festival1,
    description: "festival1",
    date: "festival1",
    location: "festival1",
    
    services: ["festival1","festival1"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },
    {
    id: 5,
    title: "festival2", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: festival2_img,
    src: festival2,
    description: "festival2",
    date: "festival2",
    location: "festival2",
    
    services: ["festival2"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },
     {
    id: 6,
    title: "festival3", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: festival3_img,
    src: festival3,
    description: "festival3",
    date: "festival3",
    location: "festival3",
    
    services: ["festival3"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },
    {
    id: 7,
    title: "festival4", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: festival4_img,
    src: festival4,
    description: "festival4",
    date: "festival4",
    location: "festival4",
    
    services: ["festival4"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },
   {
    id: 8,
    title: "festival5", // Translation key
    category: "festivals",
    type: "video",
    thumbnail: festival5_img,
    src: festival5,
    description: "festival5",
    date: "festival5",
    location: "festival5",
    
    services: ["festival5"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },

     {
    id: 9,
    title: "national1", // Translation key
    category: "nationalevents",
    type: "video",
    thumbnail:  national1_img,
    src: national1,
    description: "national1",
    date: "national1",
    location: "national1",
    
    services: ["national1"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },

     {
    id: 10,
    title: "national2", // Translation key
    category: "nationalevents",
    type: "video",
    thumbnail: national2_img,
    src: national2,
    description: "national2",
    date: "national2",
    location: "national2",
    
    services: ["national2"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },

  {
    id: 11,
    title: "national3", // Translation key
    category: "nationalevents",
    type: "video",
    thumbnail: national3_img,
    src: national3,
    description: "national3",
    date: "national3",
    location: "national3",
    
    services: ["national3"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },


  {
    id: 12,
    title: "opening1", // Translation key
    category: "openings",
    type: "video",
    thumbnail: opening1_img,
    src: opening1,
    description: "opening1",
    date: "opening1",
    location: "opening1",
    
    services: ["opening1"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },

  
  {
    id: 13,
    title: "opening2", // Translation key
    category: "openings",
    type: "video",
    thumbnail: opening2_img,
    src: opening2,
    description: "opening2",
    date: "opening2",
    location: "opening2",
    
    services: ["opening2"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },

  
  {
    id: 25,
    title: "opening3", // Translation key
    category: "openings",
    type: "video",
    thumbnail: opening3_img,
    src: opening3,
    description: "opening3",
    date: "opening3",
    location: "opening3",
    
    services: ["opening3"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },


  {
    id: 14,
    title: "opening4", // Translation key
    category: "openings",
    type: "video",
    thumbnail: opening4_img,
    src: opening4,
    description: "opening4",
    date: "opening4",
    location: "opening4",
    
    services: ["opening4"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },



  {
    id: 15,
    title: "opening5", // Translation key
    category: "openings",
    type: "video",
    thumbnail: opening5_img,
    src: opening5,
    description: "opening5",
    date: "opening5",
    location: "opening5",
    
    services: ["opening5"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },

  

  {
    id: 16,
    title: "opening6", // Translation key
    category: "openings",
    type: "video",
    thumbnail: opening6_img,
    src: opening6,
    description: "opening6",
    date: "opening6",
    location: "opening6",
    
    services: ["opening6"],
    tags: ["Heritage", "Culture", "Traditional", "Saudi"],
    featured: true,
  },
  {
    id: 17,
    title: "conference1", // Translation key
    category: "conferences",
    type: "video",
    thumbnail: conference1_img,
    src: conference1,
    description: "conference1",
    date: "conference1",
    location: "conference1",
     
    services: ["conference1"],
    tags: ["Investment", "Technology", "Global", "Business"],
  },
  {
    id: 18,
    title: "conference2", // Translation key
    category: "conferences",
    type: "livestream",
    thumbnail: conference2_img,
    src: conference2,
    description: "conference2",
    date: "conference2",
    location: "conference2",
    attendees: "6,000+ delegates",
    services: ["conference2"],
    tags: ["Investment", "Technology", "Global", "Business"],
  },

  {
    id: 19,
    title: "corporate1", // Translation key
    category: "corporate",
    type: "livestream",
    thumbnail: corporate1_img,
    src: corporate1,
    description: "corporate1",
    date: "corporate1",
    location: "corporate1",
    attendees: "6,000+ delegates",
    services: ["corporate1"],
    tags: ["Investment", "Technology", "Global", "Business"],
  }, {
    id: 20,
    title: "corporate2", // Translation key
    category: "corporate",
    type: "livestream",
    thumbnail: corporate2_img,
    src: corporate2,
    description: "corporate2",
    date: "corporate2",
    location: "corporate2",
    attendees: "6,000+ delegates",
    services: ["corporate2"],
    tags: ["Investment", "Technology", "Global", "Business"],
  },


{
    id: 21,
    title: "corporate3", // Translation key
    category: "corporate",
    type: "livestream",
    thumbnail: corporate3_img,
    src: corporate3,
    description: "corporate3",
    date: "corporate3",
    location: "corporate3",
    attendees: "6,000+ delegates",
    services: ["corporate3"],
    tags: ["Investment", "Technology", "Global", "Business"],
  },
{
    id: 22,
    title: "employee1", // Translation key
    category: "employees",
    type: "livestream",
    thumbnail: employee1_img,
    src: employee1,
    description: "employee1",
    date: "employee1",
    location: "employee1",
    attendees: "6,000+ delegates",
    services: ["employee1"],
    tags: ["Investment", "Technology", "Global", "Business"],
  },




];
