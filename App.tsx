import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HistorySection from './components/HistorySection';
import LeadershipSection from './components/LeadershipSection';
import DioceseList from './components/DioceseList';
import MiddleEastSection from './components/MiddleEastSection';
import BeliefsSection from './components/BeliefsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import { Section } from './types';

function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
      <Header onNavigate={scrollToSection} />
      
      <main className="flex-grow">
        <div id={Section.HOME}>
          <Hero onCtaClick={() => scrollToSection(Section.DIOCESES_PK)} />
        </div>
        
        <div id={Section.ABOUT} className="bg-white py-20 px-4">
            <div className="container mx-auto">
                <HistorySection />
                <div className="mt-20">
                  <BeliefsSection />
                </div>
            </div>
        </div>
        
        <div id={Section.LEADERSHIP}>
            <LeadershipSection />
        </div>

        <div id={Section.DIOCESES_PK}>
          <DioceseList />
        </div>

        <div id={Section.DIOCESE_ME}>
            <MiddleEastSection />
        </div>

        <div id={Section.GALLERY}>
            <GallerySection />
        </div>

        <div id={Section.CONTACT}>
            <ContactSection />
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;
