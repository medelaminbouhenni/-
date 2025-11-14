
import React from 'react';
import { Users, Briefcase } from 'lucide-react';

const ActivityCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-8 rounded-3xl shadow-soft h-full">
        <div className="flex items-center gap-4 mb-4">
            <div className="bg-orange-100 text-brand-orange p-3 rounded-full">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-brand-blue">{title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed">
            {children}
        </p>
    </div>
);

const ActivitiesSection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight">تعلم بالتطبيق</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                        هيكلنا مصمم لتحقيق نمو عملي ومستمر.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <ActivityCard icon={<Users size={28} />} title="جلسات تدريب أسبوعية">
                        انغمس في جلسات مركزة كل أسبوع تغطي مجموعة من الموضوعات من تقنيات الكاميرا إلى سرد القصص. احصل على ملاحظات مباشرة، واطرح الأسئلة، وتعلم في بيئة جماعية داعمة.
                    </ActivityCard>
                    <ActivityCard icon={<Briefcase size={28} />} title="مشاريع تطبيقية شهرية">
                        طبق ما تعلمته في مشروع واقعي. كل شهر، نتناول موجزًا إبداعيًا جديدًا، من الأفلام القصيرة إلى حملات وسائل التواصل الاجتماعي، مما يساعدك على بناء محفظة احترافية.
                    </ActivityCard>
                </div>
            </div>
        </section>
    );
};

export default ActivitiesSection;
