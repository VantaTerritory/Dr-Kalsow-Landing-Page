import { siteConfig } from "@/lib/site-config";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

/** Objection-handling FAQ (also the source for FAQPage JSON-LD). */
export function Faq() {
  return (
    <section className="bg-cream section-py-lg" id="faq">
      <div className="container">
        <div className="section-header">
          <Eyebrow ornament="circle">Good to Know</Eyebrow>
          <h2 className="h-sec">Questions, answered.</h2>
        </div>
        <div className="faq-list">
          <Accordion type="single" collapsible defaultValue="faq-0">
            {siteConfig.faq.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} question={item.q}>
                {item.a}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
