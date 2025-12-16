import React, { useState, useEffect } from 'react';
import { packFeatures } from '../data';
import { Check, ShieldCheck, Megaphone, Instagram, TrendingUp, ArrowRight } from 'lucide-react';

type Currency = 'EUR' | 'XOF' | 'TND';

export const Pricing: React.FC = () => {
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [fade, setFade] = useState(true);

  // Rotation automatique des devises toutes les 2 secondes
  useEffect(() => {
    const currencies: Currency[] = ['EUR', 'XOF', 'TND'];
    const interval = setInterval(() => {
      setFade(false); // Start fade out
      setTimeout(() => {
        setCurrency((prev) => {
          const currentIndex = currencies.indexOf(prev);
          const nextIndex = (currentIndex + 1) % currencies.length;
          return currencies[nextIndex];
        });
        setFade(true); // Fade in new price
      }, 200); // Wait for fade out
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderCM = () => {
    const message = "Bonjour Business 360, je suis intéressé par l'offre Community Manager à partir de 80€/mois.";
    window.open(`https://wa.me/21699570001?text=${encodeURIComponent(message)}`, '_blank');
  };

  const prices = {
    EUR: { value: '145', symbol: '€' },
    XOF: { value: '95 000', symbol: 'FCFA' },
    TND: { value: '490', symbol: 'DT' }
  };

  const cmPrices = {
    EUR: { value: '80', symbol: '€' },
    XOF: { value: '52 500', symbol: 'FCFA' },
    TND: { value: '280', symbol: 'DT' }
  };

  return (
    <section id="tarif" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration - lighter for white bg */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-50/50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-accent-50/50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 reveal">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Pitch */}
          <div className="space-y-8 sticky top-24">
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-brand-900">
              Un investissement unique <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-orange-400">Rentabilité à vie</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Dites adieu aux abonnements mensuels qui pèsent sur votre trésorerie pour votre menu. Avec Business 360, vous payez une seule fois et le système vous appartient.
            </p>
            
            <div className="flex flex-col space-y-4">
               <div className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="flex p-2 bg-brand-100 rounded-lg">
                    <ShieldCheck className="text-brand-600 w-6 h-6" />
                  </div>
                  <div>
                      <p className="font-bold text-brand-900">Garantie Satisfaction</p>
                      <p className="text-sm text-gray-500">Installation et formation incluses</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Side: Cards Stack */}
          <div className="flex flex-col gap-8">
            
            {/* MAIN OFFER CARD */}
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 relative z-10">
              {/* Top Border Accent */}
              <div className="h-2 w-full bg-gradient-to-r from-brand-600 to-accent-500"></div>

              <div className="p-8 md:p-10">
                <div className="text-center mb-8 border-b border-gray-100 pb-8">
                  <span className="inline-block py-1 px-3 rounded-full bg-accent-100 text-accent-700 text-xs font-bold uppercase tracking-wider mb-3">
                    Offre Principale
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Pack Menu Digital</h3>
                  
                  {/* Rotating Price */}
                  <div className={`flex items-baseline justify-center mt-4 transition-opacity duration-200 ${fade ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="text-5xl font-extrabold text-brand-900 tracking-tight">
                      {prices[currency].value}
                    </span>
                    <span className="text-2xl font-medium text-gray-400 ml-2">
                      {prices[currency].symbol}
                    </span>
                  </div>

                  {/* Currency Indicators (Just below price) */}
                  <div className="flex justify-center mt-4 gap-2">
                    {(['EUR', 'XOF', 'TND'] as Currency[]).map((cur) => (
                      <div
                        key={cur}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide transition-all duration-300 ${
                          currency === cur 
                            ? 'bg-brand-900 text-white shadow-md scale-105' 
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {cur === 'XOF' ? 'FCFA' : cur}
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 text-sm text-gray-500 font-medium">Paiement unique • À vie</p>
                </div>

                <ul className="space-y-4 mb-10">
                  {packFeatures.map((feature) => (
                    <li key={feature.id} className="flex items-start">
                      <div className="flex-shrink-0 w-5 h-5 bg-brand-100 rounded-full flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-brand-700" strokeWidth={3} />
                      </div>
                      <span className="ml-3 text-gray-700 font-medium text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={scrollToContact}
                  className="w-full block bg-brand-900 text-white text-center font-bold text-lg py-4 rounded-xl hover:bg-accent-600 hover:shadow-lg hover:shadow-accent-500/30 transition-all duration-300"
                >
                  Commander le Pack
                </button>
              </div>
            </div>

            {/* UPSELL: COMMUNITY MANAGER OFFER */}
            <div className="relative mt-4">
                 {/* Connector Line */}
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-px h-8 border-l-2 border-dashed border-gray-300 z-0"></div>
                 
                 <div className="bg-gradient-to-br from-brand-50 to-white rounded-3xl border-2 border-brand-100 p-8 relative overflow-hidden group hover:border-brand-300 transition-colors">
                    <div className="absolute top-0 right-0 bg-brand-200 text-brand-800 text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                        Optionnel
                    </div>
                    
                    <div className="flex items-start gap-4 mb-6">
                        <div className="bg-white p-3 rounded-xl shadow-sm text-pink-500 border border-gray-100">
                            <Megaphone size={28} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-brand-900">Boostez votre visibilité</h3>
                            <p className="text-sm text-gray-500 mt-1">Accompagnement Community Manager</p>
                        </div>
                    </div>

                    <div className="space-y-3 mb-6">
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Ne laissez pas votre menu dormir. Nous gérons vos réseaux sociaux pour attirer du trafic dans votre établissement.
                        </p>
                        <ul className="space-y-2">
                             <li className="flex items-center text-sm text-gray-700">
                                <Instagram size={16} className="text-pink-500 mr-2" /> 3 Posts & Stories / semaine
                             </li>
                             <li className="flex items-center text-sm text-gray-700">
                                <TrendingUp size={16} className="text-blue-500 mr-2" /> Création de publicités ciblées
                             </li>
                             <li className="flex items-center text-sm text-gray-700">
                                <Check size={16} className="text-green-500 mr-2" /> Réponse aux avis & messages
                             </li>
                        </ul>
                    </div>

                    <div className="flex items-center justify-between border-t border-brand-200 pt-4">
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-bold">À partir de</p>
                            <div className={`flex items-baseline transition-opacity duration-200 ${fade ? 'opacity-100' : 'opacity-0'}`}>
                                <span className="text-2xl font-extrabold text-brand-900">{cmPrices[currency].value}</span>
                                <span className="text-sm text-brand-900 font-bold ml-1">{cmPrices[currency].symbol}</span>
                                <span className="text-xs text-gray-500 ml-1">/ mois</span>
                            </div>
                        </div>
                        <button 
                            onClick={handleOrderCM}
                            className="flex items-center px-5 py-3 bg-white border border-brand-200 text-brand-900 font-bold rounded-xl hover:bg-brand-50 transition shadow-sm text-sm"
                        >
                            Cela m'intéresse <ArrowRight size={16} className="ml-2"/>
                        </button>
                    </div>
                 </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};