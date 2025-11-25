import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceExplanation } from './components/ServiceExplanation';
import { PlanConfigurator } from './components/PlanConfigurator';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [scrollToContact, setScrollToContact] = useState(false);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col w-full relative bg-white selection:bg-pop-purple selection:text-white">
      {/* Header is fixed */}
      <Header onCtaClick={handleScrollToContact} />
      
      <main className="flex-grow">
        <Hero onCtaClick={handleScrollToContact} />
        <ServiceExplanation />
        <PlanConfigurator />
        <div id="contact">
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;