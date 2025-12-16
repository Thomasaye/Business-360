import React from 'react';
import { testimonials } from '../data';
import { Quote, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-900 mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Découvrez les retours des restaurateurs qui ont digitalisé leur activité avec nous.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative hover:shadow-xl transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <div className="absolute top-8 right-8 text-brand-100 opacity-50">
                <Quote size={48} className="fill-current" />
              </div>
              
              <div className="flex-1 mb-6 relative z-10">
                <p className="text-gray-700 leading-relaxed text-lg font-medium">
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="mt-auto flex items-center border-t border-gray-50 pt-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-xl mr-4 shadow-md">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brand-900">{testimonial.author}</h4>
                  <p className="text-xs font-semibold text-accent-600 uppercase tracking-wide mt-0.5">{testimonial.establishment}</p>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};