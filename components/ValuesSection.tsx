
import React from 'react';
import { Value } from '../types';
import { EditingIcon, GraphicDesignIcon, MarketingIcon, PhotographyIcon, AiIcon, TechniciansIcon } from './icons/ValueIcons';

const values: Value[] = [
  { name: 'مونتاج', icon: EditingIcon },
  { name: 'تصميم الجرافيك', icon: GraphicDesignIcon },
  { name: 'تسويق', icon: MarketingIcon },
  { name: 'تصوير', icon: PhotographyIcon },
  { name: 'ذكاء اصطناعي', icon: AiIcon },
  { name: 'تقنيات فنية', icon: TechniciansIcon },
];

const ValueBadge: React.FC<{ value: Value }> = ({ value }) => {
  const Icon = value.icon;
  return (
    <div className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-soft-lg transition-shadow duration-300 text-center flex flex-col items-center justify-center aspect-square">
        <div className="bg-gray-100 rounded-full p-4 mb-4">
            <Icon className="w-8 h-8 text-brand-orange" />
        </div>
      <h3 className="text-xl font-bold text-brand-blue">{value.name}</h3>
    </div>
  );
};

const ValuesSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight">المحاور الرئيسية</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            المجالات الأساسية التي نركز عليها في مجتمعنا لتطوير مهاراتك.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {values.map((value) => (
            <ValueBadge key={value.name} value={value} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;