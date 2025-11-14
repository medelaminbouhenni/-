
import React from 'react';
import { Expert } from '../types';

// Reordered and updated experts to match the design
const experts: Expert[] = [
  { name: 'Sarah T.', title: 'Social Media & Content Strategy', imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400&h=400&auto=format&fit=crop' },
  { name: 'Karim L.', title: 'Lighting & Cinematography', imageUrl: 'https://images.unsplash.com/photo-1521932301385-d5392b1bce42?q=80&w=400&h=400&auto=format&fit=crop' },
  { name: 'Amine B.', title: 'Editing & VFX', imageUrl: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=400&h=400&auto=format&fit=crop' },
  { name: 'Yasmine K.', title: 'Filmmaking', imageUrl: 'https://images.unsplash.com/photo-1541829076-265840522649?q=80&w=400&h=400&auto=format&fit=crop' },
];

const ExpertCard: React.FC<{ expert: Expert }> = ({ expert }) => {
  return (
    // Added aspect-square for consistent sizing
    <div className="group relative overflow-hidden rounded-2xl aspect-square">
      <img src={expert.imageUrl} alt={expert.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      {/* Strengthened the gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      {/* Aligned text to the right and adjusted padding */}
      <div className="absolute bottom-0 right-0 p-4 text-right">
        {/* Added dot prefix and adjusted text size */}
        <h3 className="text-xl font-bold text-white">.{expert.name}</h3>
        <p className="text-sm font-semibold text-brand-orange">{expert.title}</p>
      </div>
    </div>
  );
};

const ExpertsSection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight">تعرف على الخبراء</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            تعلم من محترفين في المجال شغوفين بمشاركة معرفتهم وخبراتهم.
          </p>
        </div>
        {/* Added the bordered container as seen in the image */}
        <div className="border-2 border-blue-300 rounded-3xl p-6 md:p-10 bg-white shadow-soft">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experts.map((expert) => (
                <ExpertCard key={expert.name} expert={expert} />
            ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertsSection;
