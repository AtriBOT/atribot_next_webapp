import type { Metadata } from "next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "FAQ | AtriBOT - Robotics Education Questions",
  description: "Find answers to common questions about AtriBOT's robotics kits, courses, tutorials, and STEM education platform.",
  keywords: ["AtriBOT FAQ", "robotics kits questions", "STEM education FAQ", "AtriBOT support"],
  openGraph: {
    title: "FAQ | AtriBOT - Robotics Education Questions",
    description: "Find answers to common questions about AtriBOT's robotics kits, courses, tutorials, and STEM education platform.",
    type: "website",
    url: "https://atribot.in/faq",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "AtriBOT FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ | AtriBOT - Robotics Education Questions",
    description: "Find answers to common questions about AtriBOT's robotics kits, courses, tutorials, and STEM education platform.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default function FAQPage() {
  const faqs = [
    {
      question: "What is AtriBOT?",
      answer: "AtriBOT is a platform dedicated to making science, technology, engineering and mathematics learning accessible to everyone through interactive, browser-based simulations. You can experiment with electronics, sensors and robotics right in your browser — no special software or hardware required."
    },
    {
      question: "Are the simulations suitable for beginners?",
      answer: "Yes! Our simulations are designed for a range of skill levels, including complete beginners. Each one includes clear guidance so you can start experimenting right away."
    },
    {
      question: "What age group are AtriBOT simulations for?",
      answer: "Our simulations are primarily designed for curious young minds aged 8-16, but they are great for anyone interested in learning about science and engineering."
    },
    {
      question: "Do I need prior coding knowledge?",
      answer: "No prior knowledge is required. You explore most simulations simply by clicking and adjusting the controls, and you can learn the ideas behind them as you go."
    },
    {
      question: "Do the simulations work on mobile devices?",
      answer: "Yes. AtriBOT simulations run in any modern browser and are designed to work on desktops, tablets and phones."
    },
    {
      question: "How can I get support if I'm stuck?",
      answer: "You can browse our simulations section, check the step-by-step guides, or contact our support team through the Contact Us page."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <JsonLd data={faqSchema} />
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Frequently Asked Questions</h1>
      
      <div className="prose prose-lg max-w-none">
        <Accordion type="single" collapsible className="w-full not-prose">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-100 last:border-0 py-2">
              <AccordionTrigger className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors text-left py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-base leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
