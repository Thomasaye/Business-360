import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="relative bg-brand-900 text-white overflow-hidden">
      {/* Navbar */}
      <nav className="absolute top-0 w-full z-20 border-b border-white/10 backdrop-blur-sm bg-brand-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-2xl font-bold tracking-tight text-white">
                Business<span className="text-accent-500">360</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('fonctionnement')} className="text-gray-300 hover:text-white transition">Fonctionnement</button>
              <button onClick={() => scrollToSection('avantages')} className="text-gray-300 hover:text-white transition">Avantages</button>
              <button onClick={() => scrollToSection('tarif')} className="text-gray-300 hover:text-white transition">Tarif</button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-accent-500 hover:bg-accent-600 text-white px-5 py-2 rounded-full font-medium transition shadow-lg shadow-accent-500/30"
              >
                Commander
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white p-2"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-brand-900 border-t border-white/10 absolute w-full z-30">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => scrollToSection('fonctionnement')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-md">Fonctionnement</button>
              <button onClick={() => scrollToSection('avantages')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-md">Avantages</button>
              <button onClick={() => scrollToSection('tarif')} className="block w-full text-left px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-md">Tarif</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-center mt-4 bg-accent-500 text-white px-3 py-3 rounded-md font-bold">Commander maintenant</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Content */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full z-0 pointer-events-none">
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-accent-500/20 rounded-full blur-3xl opacity-30 mix-blend-screen animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl opacity-30 mix-blend-screen"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-8">
            Digitalisez votre établissement <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-orange-400">
              et gagnez du temps !
            </span>
          </h1>
          
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-300 leading-relaxed">
            Une solution complète pour automatiser vos commandes, améliorer l’expérience client et booster vos ventes sans effort technique.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('tarif')}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-accent-500 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-600 hover:bg-accent-600 shadow-xl shadow-accent-500/30"
            >
              Je veux mon pack
              <ArrowRight className="ml-2 -mr-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('fonctionnement')}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 focus:outline-none backdrop-blur-sm"
            >
              Découvrir la solution
            </button>
          </div>
          
          <div className="mt-16 flex justify-center gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Trust indicators/logos could go here if available, using placeholder text for now */}
             <div className="text-sm font-semibold tracking-widest uppercase text-gray-400">
                Compatible avec tous les smartphones
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};