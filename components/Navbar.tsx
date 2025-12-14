import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PHONE_DISPLAY } from '../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-stone-900/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className={`text-2xl font-serif font-bold tracking-wider ${scrolled ? 'text-white' : 'text-white'}`}>
          YETI <span className="text-sm font-sans font-light opacity-80 block md:inline md:ml-2 text-yeti-saffron">GK-2</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-stone-200 hover:text-yeti-saffron text-sm font-medium tracking-wide uppercase transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="text-white text-sm font-bold opacity-80 border-l border-stone-600 pl-6">
            {PHONE_DISPLAY}
          </div>
          <a 
            href="#reservation" 
            className="bg-yeti-saffron hover:bg-orange-800 text-white px-6 py-2 rounded text-sm font-bold transition-transform transform hover:-translate-y-0.5"
          >
            Book Table
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-stone-900 border-t border-stone-800 p-6 flex flex-col gap-4 shadow-xl md:hidden">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-medium border-b border-stone-800 pb-2"
            >
              {link.name}
            </a>
          ))}
          <a 
             href="#reservation"
             onClick={() => setIsOpen(false)}
             className="bg-yeti-saffron text-white text-center py-3 rounded mt-2 font-bold"
          >
            Book a Table
          </a>
        </div>
      )}
    </nav>
  );
};