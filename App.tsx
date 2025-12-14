import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { MenuHighlights } from './components/MenuHighlights';
import { Experience } from './components/Experience';
import { Reservation } from './components/Reservation';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { ChatWidget } from './components/ChatWidget';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        <MenuHighlights />
        <Experience />
        <Reservation />
        <Testimonials />
      </main>
      <Footer />
      <StickyMobileCTA />
      <ChatWidget />
    </div>
  );
}

export default App;