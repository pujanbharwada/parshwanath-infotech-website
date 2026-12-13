import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { FounderSection } from './components/FounderSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-boosted');
    } else {
      root.classList.remove('text-boosted');
    }
  }, [largeText]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172333] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-lg focus:bg-[#D4AF63] focus:text-[#071629] focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProductsSection />
        <WhyChooseUsSection />
        <FounderSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
