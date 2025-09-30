import React, { useState } from 'react';

const faqs = [
  {
    question: 'What is CryptoLive?',
    answer: 'CryptoLive is a platform that provides real-time updates on all cryptocurrencies and exchange information.',
  },
  {
    question: 'How frequently is the data updated?',
    answer: 'Data is updated every few seconds to ensure you have the most current information.',
  },
  {
    question: 'Is there a mobile version of CryptoLive?',
    answer: 'Yes, CryptoLive is fully responsive and works seamlessly on all devices.',
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach out to our support team via the contact form on our website.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-transparent py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-700 rounded-lg bg-white/5 backdrop-blur-sm transition-all duration-300"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left px-6 py-4 text-white font-medium flex justify-between items-center"
            >
              {faq.question}
              <span className="ml-4 text-white">
                {openIndex === index ? '-' : '+'}
              </span>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-300">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
