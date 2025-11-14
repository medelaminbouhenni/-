import React from 'react';

const HeroSection: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
  return (
    <section className="relative bg-white pt-24 pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      </div>
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-brand-blue leading-tight tracking-tighter">
          بوابتك للاحتراف في الإعلام
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-orange to-amber-500">
            تبدأ هنا
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
          مجتمع للأشخاص الذين يرغبون في دخول مجال الإعلام، سواء كانوا مبتدئين أو محترفين، لإتقان صناعة الأفلام وإنشاء المحتوى.
        </p>
        <div className="mt-10">
          <button
            onClick={onNavigate}
            className="bg-brand-blue text-white font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-transform duration-300 transform hover:scale-105 shadow-lg"
          >
            سجل الان
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;