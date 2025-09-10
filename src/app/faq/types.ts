export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface FAQCategory {
  name: string;
  icon: string;
  description: string;
}
