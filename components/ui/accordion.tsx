"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

/**
 * shadcn-style accordion primitives built on Radix, styled with the
 * Aubergine `.faq-*` token classes. Used by the FAQ section (and the
 * markup doubles as FAQPage JSON-LD source).
 */
export const Accordion = RadixAccordion.Root;

export function AccordionItem({
  value,
  question,
  children,
}: {
  value: string;
  question: string;
  children: React.ReactNode;
}) {
  return (
    <RadixAccordion.Item className="faq-item" value={value}>
      <RadixAccordion.Header asChild>
        <h3 style={{ margin: 0 }}>
          <RadixAccordion.Trigger className="faq-trigger">
            <span>{question}</span>
            <Plus className="faq-icon" size={20} strokeWidth={1.25} aria-hidden />
          </RadixAccordion.Trigger>
        </h3>
      </RadixAccordion.Header>
      <RadixAccordion.Content className="faq-content">
        <div className="faq-content-inner">{children}</div>
      </RadixAccordion.Content>
    </RadixAccordion.Item>
  );
}
