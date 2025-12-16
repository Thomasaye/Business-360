import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-900 text-gray-400 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-8 text-center md:text-left">
          
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-white text-xl font-bold mb-4">Business<span className="text-accent-500">360</span></h3>
            <p className="text-sm leading-relaxed mb-4 max-w-xs mx-auto md:mx-0">
              Thomas Bilel – Fondateur
            </p>
            <p className="text-sm max-w-xs mx-auto md:mx-0">
              Nous accompagnons les entreprises dans leur transformation digitale avec des solutions simples, efficaces et rentables.
            </p>
          </div>
          
          {/* Contact Column */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-semibold mb-4 text-lg">Contact</h4>
            <ul className="space-y-4 text-sm w-full flex flex-col items-center md:items-start">
              <li className="flex items-center justify-center md:justify-start">
                <Mail className="w-4 h-4 mr-2 text-accent-500" />
                <a href="mailto:business360tn@pm.me" className="hover:text-white transition">business360tn@pm.me</a>
              </li>
              <li className="flex items-center justify-center md:justify-start">
                <Phone className="w-4 h-4 mr-2 text-accent-500" />
                <a href="tel:+21699570001" className="hover:text-white transition">+216 99 57 00 01</a>
              </li>
            </ul>
          </div>

          {/* Location Column */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-semibold mb-4 text-lg">Localisation</h4>
            <ul className="space-y-4 text-sm w-full flex flex-col items-center md:items-start">
              <li className="flex items-center justify-center md:justify-start">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-accent-500" />
                <span>4010 Sousse, Tunisie</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-sm">
          <p>&copy; 2025 Business 360. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};