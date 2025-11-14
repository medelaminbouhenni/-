
import React from 'react';
import { Testimonial } from '../types';
import { Star } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    name: 'أحمد م.',
    quote: 'كانت تجربة رائعة! تعلمت الكثير عن المونتاج والتصوير السينمائي. الخبراء كانوا داعمين جدًا والمعرفة المقدمة كانت عملية ومفيدة للغاية.',
    imageUrl: 'https://picsum.photos/seed/ahmed/100/100'
  },
  {
    name: 'فاطمة س.',
    quote: 'كمبتدئة، كنت أبحث عن مجتمع يساعدني على البدء. شموع للإنتاج كان المكان المثالي. المشاريع الشهرية ساعدتني على بناء معرض أعمالي بثقة.',
    imageUrl: 'https://picsum.photos/seed/fatima/100/100'
  },
  {
    name: 'علي ح.',
    quote: 'المحتوى يتجاوز الأساسيات ويغوص في تقنيات متقدمة. الجلسات الأسبوعية تفاعلية وتوفر فرصة حقيقية للتعلم من الأفضل في المجال.',
    imageUrl: 'https://picsum.photos/seed/ali/100/100'
  }
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-3xl shadow-soft flex flex-col h-full">
    <div className="flex text-yellow-400 mb-4">
      {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
    </div>
    <p className="text-gray-600 mb-6 flex-grow">"{testimonial.quote}"</p>
    <div className="flex items-center">
      <img src={testimonial.imageUrl} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
      <div className="mr-4">
        <h4 className="font-bold text-brand-blue">{testimonial.name}</h4>
      </div>
    </div>
  </div>
);

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight">ماذا يقول أعضاؤنا</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            آراء حقيقية من مبدعين وجدوا قيمة في مجتمعنا.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
