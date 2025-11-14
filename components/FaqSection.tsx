
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'هل أحتاج إلى خلفية إعلامية؟',
    answer: 'لا، الدورة موجهة للمبتدئين والمحترفين الذين يرغبون في تعلم المزيد وتثبيت المكتسبات القبلية.',
  },
  {
    question: 'هل الدورة تطبيقية؟',
    answer: 'نعم، نركز بشكل كبير على الجانب التطبيقي لضمان اكتساب مهارات عملية حقيقية.',
  },
  {
    question: 'ما هي الأدوات أو البرامج التي أحتاجها؟',
    answer: 'سنغطي مجموعة متنوعة من الأدوات، بعضها مجاني وبعضها مدفوع. سنقدم دائمًا بدائل ونركز على التقنيات التي يمكن تطبيقها عبر برامج مختلفة.',
  },
];

const FaqItem: React.FC<{ faq: typeof faqs[0]; isOpen: boolean; onClick: () => void }> = ({ faq, isOpen, onClick }) => (
  <div className="border-b border-gray-200 py-6">
    <button onClick={onClick} className="w-full flex justify-between items-center text-right">
      <h3 className="text-lg font-semibold text-brand-blue text-right">{faq.question}</h3>
      <ChevronDown className={`w-6 h-6 text-brand-orange transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
    </button>
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
      <p className="text-gray-600 text-right pr-2">{faq.answer}</p>
    </div>
  </div>
);

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight">الأسئلة الشائعة</h2>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => handleClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
