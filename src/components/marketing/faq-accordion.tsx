import { Accordion } from "@/components/ui/accordion";
import type { FaqItem } from "@/types/content";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <Accordion
      items={items.map((item) => ({ question: item.question, answer: item.answer }))}
      defaultOpenIndex={0}
    />
  );
}
