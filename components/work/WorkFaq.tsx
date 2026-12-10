import AnimatedSection from "@/components/ui/AnimatedSection";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { faqSchema } from "@/lib/schema";

export interface WorkFaqItem {
  question: string;
  answer: string;
}

/**
 * FAQ section for a case study, with its FAQPage JSON-LD. Answers stay in the
 * HTML (the accordion only collapses them), so search engines and AI answer
 * engines can read them. Rule: every answer uses facts already on that page.
 * White background, so it can sit directly above Related Case Studies.
 */
export default function WorkFaq({ title, faqs }: { title: string; faqs: WorkFaqItem[] }) {
  return (
    <section className="bg-white py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <div className="max-w-4xl mx-auto px-6 lg:px-20">
        <AnimatedSection>
          <p className="section-eyebrow text-beast-pink mb-2">FAQ</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-8">{title}</h2>
          <FaqAccordion faqs={faqs} />
        </AnimatedSection>
      </div>
    </section>
  );
}
