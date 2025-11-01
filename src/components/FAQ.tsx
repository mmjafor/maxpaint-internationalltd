import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What types of paints do you offer?',
      answer: 'We offer a comprehensive range including interior paints, exterior paints, industrial coatings, decorative finishes, primers, and thinners. Each product line is designed for specific applications and surfaces.',
    },
    {
      question: 'Are your paints eco-friendly?',
      answer: 'Yes, all our paints are formulated with environmental safety in mind. We use low-VOC and non-toxic ingredients that are safe for your family and the environment while maintaining superior quality and durability.',
    },
    {
      question: 'How long does the paint last?',
      answer: 'Our paints are designed for long-lasting durability. Interior paints typically last 7-10 years, while exterior paints can last 5-7 years depending on weather conditions and surface preparation. Industrial coatings offer even greater longevity.',
    },
    {
      question: 'Do you provide color consultation services?',
      answer: 'Yes, we offer professional color consultation services to help you choose the perfect colors for your space. Our experts can guide you through our extensive color palette and recommend combinations that suit your style.',
    },
    {
      question: 'What is the coverage area per liter?',
      answer: 'Coverage varies by product type, but typically our paints cover 10-12 square meters per liter per coat on smooth surfaces. The actual coverage depends on surface porosity, texture, and application method.',
    },
    {
      question: 'Do you offer warranties on your products?',
      answer: 'Yes, we stand behind the quality of our products with comprehensive warranties. The warranty period varies by product line, ranging from 2 to 5 years. Please contact us for specific warranty details.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our products and services.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 pr-4">
                  {faq.question}
                </h3>
                <span className="flex-shrink-0 text-red-600">
                  {openIndex === index ? <Minus size={24} /> : <Plus size={24} />}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
