import React, { useState } from 'react';
import { Camera, Scissors, Lightbulb, FileText, Clapperboard, PenTool, Megaphone, BrainCircuit, Users, ArrowLeft } from 'lucide-react';
import Logo from './Logo';
import Footer from './Footer';

const skills = [
  { name: 'التصوير', icon: Camera },
  { name: 'المونتاج', icon: Scissors },
  { name: 'الإضاءة', icon: Lightbulb },
  { name: 'كتابة المحتوى والسيناريو', icon: FileText },
  { name: 'الإخراج والصوت', icon: Clapperboard },
  { name: 'التصميم الجرافيكي', icon: PenTool },
  { name: 'التسويق الدعوي والسوشيال ميديا', icon: Megaphone },
  { name: 'الذكاء الاصطناعي في المحتوى', icon: BrainCircuit },
];

const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-8 rounded-3xl shadow-soft mb-8">
    <h2 className="text-2xl font-bold text-brand-blue mb-6">{title}</h2>
    {children}
  </div>
);

const InputField: React.FC<{ label: string; type: string; placeholder: string }> = ({ label, type, placeholder }) => (
  <div>
    <label className="block text-gray-700 font-semibold mb-2">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow duration-300 shadow-inner-soft"
    />
  </div>
);

const CheckboxField: React.FC<{ skill: typeof skills[0], checked: boolean, onChange: () => void }> = ({ skill, checked, onChange }) => (
    <label className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-soft border-2 border-transparent has-[:checked]:border-brand-gold has-[:checked]:bg-yellow-50">
      <div className="relative flex items-center justify-center">
        <input type="checkbox" checked={checked} onChange={onChange} className="appearance-none custom-checkbox w-6 h-6 border-2 border-gray-300 rounded-md transition-colors duration-300" />
        <svg className="absolute w-4 h-4 text-white opacity-0 transition-opacity" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <skill.icon className="w-6 h-6 text-brand-orange" />
      <span className="font-semibold text-gray-700">{skill.name}</span>
    </label>
);

const RegistrationForm: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
    const [hasExperience, setHasExperience] = useState<boolean | null>(null);
    const [masteredSkills, setMasteredSkills] = useState<Record<string, boolean>>({});
    const [developSkills, setDevelopSkills] = useState<Record<string, boolean>>({});

    const handleSkillChange = (skillName: string, type: 'mastered' | 'develop') => {
        const setter = type === 'mastered' ? setMasteredSkills : setDevelopSkills;
        setter(prev => ({...prev, [skillName]: !prev[skillName]}));
    };

    return (
        <div className="bg-brand-beige min-h-screen text-gray-800">
             <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-orange transition-colors">
                        <ArrowLeft size={20} />
                        <span>العودة للرئيسية</span>
                    </button>
                    <div onClick={() => onNavigate('home')} className="cursor-pointer">
                        <Logo className="h-14" />
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 py-12">
                <section className="text-center mb-12">
                    <div className="inline-block bg-white p-4 rounded-full shadow-soft mb-4">
                        <Users className="w-10 h-10 text-brand-gold" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-brand-blue leading-tight">
                        استمارة الانضمام إلى مجتمع شموع للإنتاج
                    </h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                        مجتمع شبابي يجمع صُنّاع المحتوى والإنتاج الدعوي للتعلّم، التطور، وصناعة مشاريع هادفة.
                    </p>
                </section>
                
                <form className="max-w-4xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                    <FormSection title="المعلومات الأساسية">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField label="الاسم الكامل" type="text" placeholder="مثال: أحمد محمد" />
                            <InputField label="العمر" type="number" placeholder="مثال: 25" />
                            <InputField label="المدينة / الولاية" type="text" placeholder="مثال: الرياض" />
                            <InputField label="البريد الإلكتروني" type="email" placeholder="email@example.com" />
                            <InputField label="رابط حساب فيسبوك أو إنستغرام" type="url" placeholder="https://..." />
                            <InputField label="رقم الهاتف (مرتبط بتلغرام)" type="tel" placeholder="+966..." />
                        </div>
                    </FormSection>

                    <FormSection title="المهارات والاهتمامات">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-200">
                                <h3 className="font-bold text-lg text-gray-800 mb-4">المهارات التي تتقنها:</h3>
                                <div className="space-y-3">
                                    {skills.map(skill => <CheckboxField key={skill.name} skill={skill} checked={!!masteredSkills[skill.name]} onChange={() => handleSkillChange(skill.name, 'mastered')} />)}
                                </div>
                            </div>
                            <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-200">
                                <h3 className="font-bold text-lg text-gray-800 mb-4">المهارات التي ترغب في تطويرها:</h3>
                                <div className="space-y-3">
                                     {skills.map(skill => <CheckboxField key={skill.name} skill={skill} checked={!!developSkills[skill.name]} onChange={() => handleSkillChange(skill.name, 'develop')} />)}
                                </div>
                            </div>
                        </div>
                    </FormSection>

                    <FormSection title="الخبرة السابقة">
                        <p className="font-semibold text-gray-700 mb-4">هل لديك أعمال سابقة في مجال صناعة المحتوى؟</p>
                        <div className="flex gap-4 mb-6">
                            <button onClick={() => setHasExperience(true)} className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 w-28 ${hasExperience === true ? 'bg-brand-blue text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>نعم</button>
                            <button onClick={() => setHasExperience(false)} className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 w-28 ${hasExperience === false ? 'bg-brand-blue text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>لا</button>
                        </div>
                        {hasExperience && (
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">يرجى ذكر أمثلة لأعمالك السابقة (روابط أو وصف):</label>
                                <textarea placeholder="أضف روابط لمشاريعك أو صف خبرتك..." rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow duration-300 shadow-inner-soft"></textarea>
                            </div>
                        )}
                    </FormSection>

                    <FormSection title="الهدف من الانضمام">
                        <label className="block text-gray-700 font-semibold mb-2">ما الذي ترغب في تطويره أو تحقيقه داخل مجتمع شموع؟</label>
                        <textarea placeholder="أهدافي، طموحاتي، المهارات التي أريد التركيز عليها..." rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow duration-300 shadow-inner-soft"></textarea>
                    </FormSection>

                    <FormSection title="الالتزام">
                        <div className="space-y-6">
                            <div>
                                <p className="font-semibold text-gray-700 mb-3">هل يمكنك المشاركة في المهام الشهرية؟</p>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="monthly" className="w-5 h-5 text-brand-gold focus:ring-brand-gold"/> <span>نعم</span></label>
                                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="monthly" className="w-5 h-5 text-brand-gold focus:ring-brand-gold"/> <span>لا</span></label>
                                </div>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700 mb-3">الوقت الأسبوعي الذي تستطيع تخصيصه:</p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <label className="flex-1 has-[:checked]:bg-yellow-50 has-[:checked]:border-brand-gold border-2 border-gray-200 p-3 rounded-xl cursor-pointer transition-all duration-300"><input type="radio" name="hours" className="sr-only"/> <span className="font-medium">أقل من ساعتين</span></label>
                                    <label className="flex-1 has-[:checked]:bg-yellow-50 has-[:checked]:border-brand-gold border-2 border-gray-200 p-3 rounded-xl cursor-pointer transition-all duration-300"><input type="radio" name="hours" className="sr-only"/> <span className="font-medium">من 2 إلى 5 ساعات</span></label>
                                    <label className="flex-1 has-[:checked]:bg-yellow-50 has-[:checked]:border-brand-gold border-2 border-gray-200 p-3 rounded-xl cursor-pointer transition-all duration-300"><input type="radio" name="hours" className="sr-only"/> <span className="font-medium">أكثر من 5 ساعات</span></label>
                                </div>
                            </div>
                        </div>
                    </FormSection>
                    
                    <FormSection title="كلمة أخيرة">
                        <label className="block text-gray-700 font-semibold mb-2">لماذا ترغب في أن تكون جزءًا من مجتمع شموع للإنتاج؟</label>
                        <textarea placeholder="شاركنا شغفك وأسباب اهتمامك..." rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-yellow transition-shadow duration-300 shadow-inner-soft"></textarea>
                    </FormSection>
                    
                    <div className="text-center mt-12">
                        <button type="submit" className="bg-brand-gold text-white font-bold text-lg px-16 py-4 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-yellow-800/20">
                            إرسال الاستمارة
                        </button>
                    </div>
                </form>
            </main>

            <Footer />
        </div>
    );
}

export default RegistrationForm;
