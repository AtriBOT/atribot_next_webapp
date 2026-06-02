import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQPage() {
  const faqs = [
    {
      question: "What is AtriBOT?",
      answer: "AtriBOT is a platform dedicated to making robotics and electronics learning accessible to everyone through DIY kits, tutorials, and a supportive community."
    },
    {
      question: "Are the kits suitable for beginners?",
      answer: "Yes! Our kits are designed for various skill levels, including complete beginners. Each kit comes with detailed step-by-step instructions."
    },
    {
      question: "What age group are AtriBOT kits for?",
      answer: "Our kits are primarily designed for young minds aged 8-16, but they are great for anyone interested in learning robotics."
    },
    {
      question: "Do I need prior coding knowledge?",
      answer: "No prior knowledge is required for our beginner kits. We provide all the necessary code and explain how it works."
    },
    {
      question: "How can I get support if I'm stuck?",
      answer: "You can visit our tutorials section, check the community projects, or contact our support team through the contact page."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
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
