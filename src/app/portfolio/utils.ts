import { useTranslations } from "next-intl";
import { portfolioItems } from "./data";

/**
 * Hook to get translated portfolio items
 */
export function usePortfolioItems() {
  const t = useTranslations("portfolio.items");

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
        const translatedItem = t.raw(item.title);
        return {
          ...item,
          title: translatedItem.title,
          description: translatedItem.description,
          date: translatedItem.date,
          location: translatedItem.location,
          services: translatedItem.services,
        };
      } catch (error) {
        // If translation doesn't exist, return original item
        return item;
      }
    }

    // For items that don't have translations yet, return as is
    return item;
  });
}
