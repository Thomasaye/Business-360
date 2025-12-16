import React from 'react';
import { advantages } from '../data';

export const Benefits: React.FC = () => {
  return (
    <section id="avantages" className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="text-center mb-12">
          <span className="text-accent-600 font-bold tracking-wide uppercase text-sm">Performance</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-900 mt-2 mb-4">
            Tout ce que vous y gagnez
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Une solution complète pensée pour optimiser chaque aspect de votre restaurant.
          </p>
        </div>

        {/* Grid compacte style "cartes" */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {advantages.map((advantage) => (
            <div 
              key={advantage.id} 
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md hover:border-accent-200 transition-all duration-300 group h-full"
            >
              <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent-50 transition-colors">
                <advantage.icon className="w-6 h-6 text-brand-600 group-hover:text-accent-500 transition-colors" />
              </div>
              <h3 className="text-sm font-bold text-brand-900 mb-2 group-hover:text-accent-600 transition-colors uppercase tracking-tight">
                {advantage.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};