import React from 'react';

const CtaSection: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
  return (
    <section id="join" className="py-24 bg-brand-blue">
      <div className="container mx-auto px-6 text-center">
         <div className="relative max-w-3xl mx-auto">
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-brand-orange rounded-full mix-blend-lighten filter blur-2xl opacity-40 animate-blob"></div>
            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-blue-400 rounded-full mix-blend-lighten filter blur-2xl opacity-40 animate-blob animation-delay-4000"></div>

            <h2 className="text-4xl font-extrabold text-white tracking-tight">
              جاهز للارتقاء بمهاراتك؟
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
              انضم إلى مجتمع من المبدعين الشغوفين وابدأ في تحويل رؤيتك الإبداعية إلى واقع.
            </p>
            <div className="mt-10">
              <button
                onClick={onNavigate}
                className="bg-brand-orange text-white font-bold px-8 py-4 rounded-full hover:opacity-90 transition-opacity duration-300 transform hover:scale-105 shadow-lg"
              >
                سجل الآن
              </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;