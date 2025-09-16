import { useTranslation } from "@/hooks/useTranslation";
import { portfolioItems } from "./data";

/**
 * Hook to get translated portfolio items
 */
export function usePortfolioItems() {
  const { tRaw } = useTranslation("portfolio.items");

  return portfolioItems.map((item) => {
    // For items that have translation keys
    if (
      [
        "bookFair",
        "culturalFestival",
        "fintechConference",
        "aramcoOpening",
        "neomProject",
        "shoppingFestival",
      ].includes(item.title)
    ) {
      try {
        const translatedItem = tRaw(item.title);
        if (translatedItem && typeof translatedItem === "object") {
          return {
            ...item,
            title: translatedItem.title || item.title,
            description: translatedItem.description || item.description,
            date: translatedItem.date || item.date,
            location: translatedItem.location || item.location,
            services: translatedItem.services || item.services,
          };
        }
      } catch (error) {
        // If translation doesn't exist, return original item
        console.warn(`Translation not found for portfolio item: ${item.title}`);
      }
    }

    // For items that don't have translations yet, return as is
    return item;
  });
}
