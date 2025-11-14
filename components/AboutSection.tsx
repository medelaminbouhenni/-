
import React from 'react';
import { Tv, Combine, Users } from 'lucide-react';

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; className?: string }> = ({ icon, title, children, className }) => (
    <div className={`p-8 rounded-3xl shadow-soft transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1 ${className}`}>
        <div className="flex items-center gap-4">
            <div className="bg-white p-3 rounded-full shadow-inner-soft">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-brand-blue">{title}</h3>
        </div>
        <p className="mt-4 text-gray-600">{children}</p>
    </div>
);

const AboutSection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight">
                        لماذا مجتمع شموع؟
                    </h2>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                        نحن هنا لتوفير المساحة والمعرفة والاتصالات التي تحتاجها للتميز في المشهد الإعلامي الحديث.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <InfoCard 
                        icon={<Tv className="text-brand-orange" size={24}/>} 
                        title="دورات متنوعة"
                        className="bg-orange-50"
                     >
                        نقدم دورات إلكترونية وحضورية لتناسب جميع الاحتياجات ومستويات الخبرة.
                    </InfoCard>
                    <InfoCard 
                        icon={<Combine className="text-brand-blue" size={24}/>} 
                        title="نهج متكامل"
                        className="bg-blue-50"
                    >
                        ندمج بين المعرفة النظرية والتطبيق العملي لضمان أقصى استفادة وبناء مهارات حقيقية.
                    </InfoCard>
                    <InfoCard 
                        icon={<Users className="text-brand-orange" size={24}/>} 
                        title="خبراء المجال"
                        className="bg-orange-50"
                    >
                        تعلم على يد أساتذة ومختصين شغوفين بمشاركة خبراتهم في المجال الإعلامي.
                    </InfoCard>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;