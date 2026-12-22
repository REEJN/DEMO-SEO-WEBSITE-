import { useState } from 'react';
import { BlogSection } from './components/BlogSection';
import { ConsultationForm } from './components/ConsultationForm';
import { EventTypes } from './components/EventTypes';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HistorySection } from './components/HistorySection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { StyleShowcase } from './components/StyleShowcase';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { EVENT_CATEGORIES, PLANNING_TIERS, STYLE_COLLECTIONS } from './data/atelierData';

export function App() {
  const [selectedStyle, setSelectedStyle] = useState(STYLE_COLLECTIONS[0].name);
  const [selectedEvent, setSelectedEvent] = useState(EVENT_CATEGORIES[0].title);
  const [selectedTier, setSelectedTier] = useState(PLANNING_TIERS[0].name);

  const scrollToInquiry = () => {
    const el = document.getElementById('inquire');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectStyle = (styleName: string) => {
    setSelectedStyle(styleName);
    scrollToInquiry();
  };

  const handleSelectEvent = (eventTitle: string, tierName?: string) => {
    setSelectedEvent(eventTitle);
    if (tierName) setSelectedTier(tierName);
    scrollToInquiry();
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <StyleShowcase onSelectStyleForInquiry={handleSelectStyle} />
        <EventTypes onSelectEventForInquiry={handleSelectEvent} />
        <PortfolioSection onInquireStyle={handleSelectStyle} />
        <HistorySection />
        <BlogSection />
        <TestimonialsAndFaq />
        <ConsultationForm
          selectedStyle={selectedStyle}
          selectedEvent={selectedEvent}
          selectedTier={selectedTier}
          onChangeStyle={setSelectedStyle}
          onChangeEvent={setSelectedEvent}
          onChangeTier={setSelectedTier}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
