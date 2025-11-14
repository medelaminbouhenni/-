import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ValuesSection from './components/ValuesSection';
import ActivitiesSection from './components/ActivitiesSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import RegistrationForm from './components/RegistrationForm';

const App: React.FC = () => {
  const [page, setPage] = useState('home'); // 'home' or 'register'

  const navigateTo = (target: string) => {
    setPage(target);
    window.scrollTo(0, 0);
  };

  if (page === 'register') {
    return <RegistrationForm onNavigate={navigateTo} />;
  }

  return (
    <div className="bg-white min-h-screen text-gray-800">
      <Header onNavigate={() => navigateTo('register')} />
      <main>
        <HeroSection onNavigate={() => navigateTo('register')} />
        <AboutSection />
        <ValuesSection />
        <ActivitiesSection />
        <FaqSection />
        <CtaSection onNavigate={() => navigateTo('register')} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
