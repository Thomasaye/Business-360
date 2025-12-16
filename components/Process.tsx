import React, { useState, useEffect } from 'react';
import { steps } from '../data';
import { TrendingUp, Clock, ShieldCheck, Search, QrCode, Check, ChevronRight, Smartphone, Tablet, ChevronDown, Minus, Plus } from 'lucide-react';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-cycle through steps
  useEffect(() => {
    let interval: any;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setActiveStep((prev) => (prev === steps.length ? 1 : prev + 1));
      }, 4000); // Slightly longer for more details
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleStepClick = (id: number) => {
    setActiveStep(id);
    setIsAutoPlaying(false); // Stop auto-play if user interacts
  };

  const foodImages = [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60", // Burger
    "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=60", // Pizza
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=60", // Salad
    "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=60", // Sushi
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=60", // Drink
    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=60"  // Dessert
  ];

  return (
    <section id="fonctionnement" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-brand-900 mb-6">Pourquoi passer au digital ?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Une solution moderne qui remplace vos menus papier et fluidifie le service.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
              <TrendingUp className="text-accent-500 w-8 h-8 mb-3" />
              <h3 className="font-semibold text-brand-900 text-sm">Booster les ventes</h3>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
              <Clock className="text-accent-500 w-8 h-8 mb-3" />
              <h3 className="font-semibold text-brand-900 text-sm">Gagner du temps</h3>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
              <ShieldCheck className="text-accent-500 w-8 h-8 mb-3" />
              <h3 className="font-semibold text-brand-900 text-sm">Éviter les erreurs</h3>
            </div>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            
            {/* Left: Steps List with Active State */}
            <div className="space-y-4 relative mb-16 lg:mb-0 order-2 lg:order-1">
                <div className="text-left mb-8">
                    <span className="text-accent-600 font-bold tracking-wide uppercase text-sm">Démonstration</span>
                    <h2 className="mt-2 text-3xl font-extrabold text-brand-900">Comment ça marche ?</h2>
                    <p className="text-sm text-gray-500 mt-2">Cliquez sur une étape pour voir l'aperçu.</p>
                </div>
                
                {steps.map((step, index) => (
                    <div 
                      key={step.id} 
                      onClick={() => handleStepClick(step.id)}
                      className={`relative flex gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                        activeStep === step.id 
                          ? 'bg-white border-accent-200 shadow-md transform scale-[1.02]' 
                          : 'bg-transparent border-transparent hover:bg-gray-100'
                      }`}
                    >
                        {/* Progress Bar for active step */}
                        {activeStep === step.id && isAutoPlaying && (
                          <div className="absolute bottom-0 left-0 h-1 bg-accent-500 transition-all duration-[4000ms] ease-linear w-full rounded-b-xl opacity-20"></div>
                        )}

                        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                          activeStep === step.id ? 'bg-accent-500 text-white shadow-lg' : 'bg-white border border-gray-200 text-gray-400'
                        }`}>
                            <step.icon className="w-5 h-5" />
                        </div>
                        
                        <div>
                             <h3 className={`font-bold text-lg mb-1 ${activeStep === step.id ? 'text-brand-900' : 'text-gray-500'}`}>
                                {step.title}
                             </h3>
                             <p className={`text-sm leading-relaxed ${activeStep === step.id ? 'text-gray-600' : 'text-gray-400'}`}>
                                {step.description}
                             </p>
                        </div>
                        
                        {activeStep === step.id && (
                          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-accent-500 w-5 h-5" />
                        )}
                    </div>
                ))}
            </div>

            {/* Right: Dynamic Device Gallery */}
            <div className="relative h-[650px] flex items-center justify-center perspective-1000 order-1 lg:order-2">
                
                {/* Background Decor */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-100/50 to-accent-100/50 rounded-full blur-3xl opacity-60 transform scale-90"></div>

                {/* TABLET MOCKUP (Background) */}
                <div className={`absolute top-10 right-0 lg:-right-10 w-[460px] h-[340px] bg-gray-900 rounded-[2rem] shadow-2xl border-[8px] border-gray-800 transition-all duration-700 ease-out transform ${
                  activeStep === 2 || activeStep === 3 ? 'translate-x-0 translate-y-0 opacity-100 scale-100 z-10' : 'translate-x-12 translate-y-12 opacity-40 scale-95 z-0'
                }`}>
                   {/* Tablet Camera */}
                   <div className="absolute top-1/2 -right-2 w-1 h-12 bg-gray-800 rounded-r-md"></div>
                   
                   {/* Tablet Screen */}
                   <div className="w-full h-full bg-gray-100 rounded-[1.5rem] overflow-hidden relative">
                      {/* Fake Tablet Header */}
                      <div className="bg-white h-10 flex items-center px-4 justify-between border-b border-gray-200">
                        <div className="flex gap-2">
                           <div className="w-2 h-2 rounded-full bg-red-400"></div>
                           <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                        </div>
                        <div className="w-24 h-2 bg-gray-200 rounded-full"></div>
                      </div>
                      {/* Fake Tablet Content (Grid) */}
                      <div className="p-4 grid grid-cols-3 gap-3 overflow-y-auto h-[calc(100%-2.5rem)]">
                         {foodImages.map((img, i) => (
                           <div key={i} className="bg-white rounded-lg p-2 shadow-sm space-y-2">
                              <div className="h-20 w-full rounded-md overflow-hidden bg-gray-100">
                                <img src={img} alt="Plat" className="w-full h-full object-cover" />
                              </div>
                              <div className="h-2 w-20 bg-gray-200 rounded"></div>
                              <div className="h-2 w-8 bg-accent-200 rounded"></div>
                           </div>
                         ))}
                      </div>
                      
                      {/* Overlay when not active */}
                      {(activeStep !== 2 && activeStep !== 3) && <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>}
                   </div>
                </div>

                {/* PHONE MOCKUP (Foreground) */}
                <div className={`relative w-[280px] h-[580px] bg-gray-900 rounded-[3rem] border-[10px] border-gray-900 shadow-2xl transition-all duration-500 transform ${
                   activeStep === 2 || activeStep === 3 ? '-translate-x-16 lg:-translate-x-24 scale-90' : 'translate-x-0 scale-100'
                } z-20`}>
                    
                    {/* Screen Container */}
                    <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden relative">
                        
                        {/* Status Bar */}
                        <div className="h-7 bg-white flex justify-between items-center px-5 pt-2 z-30 relative shadow-sm">
                            <span className="text-[10px] font-bold">12:30</span>
                            <div className="flex gap-1">
                                <div className="w-4 h-1.5 bg-gray-800 rounded-sm"></div>
                            </div>
                        </div>

                        {/* DYNAMIC SCREEN CONTENT */}
                        <div className="h-full relative overflow-hidden">
                            
                            {/* Step 1: Welcome & Table Selection (Replaced black Scan screen) */}
                            <div className={`absolute inset-0 bg-white transition-all duration-500 flex flex-col items-center pt-12 px-6 ${activeStep === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                                <div className="w-20 h-20 bg-brand-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl transform rotate-3">
                                    <span className="text-white font-bold text-2xl tracking-tighter">B360</span>
                                </div>
                                
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Bienvenue !</h3>
                                <p className="text-gray-500 text-center text-sm mb-8 leading-relaxed">
                                  Installez-vous confortablement.<br/>Le meilleur de notre cuisine est à portée de main.
                                </p>
                                
                                <div className="w-full bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-6 shadow-sm">
                                   <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
                                      <QrCode size={14}/> Votre Table
                                   </label>
                                   <div className="relative">
                                      <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-3 shadow-inner">
                                          <span className="font-bold text-gray-800 text-lg pl-2">Table 04</span>
                                          <ChevronDown size={20} className="text-gray-400" />
                                      </div>
                                   </div>
                                </div>
                                
                                <div className="w-full bg-brand-900 text-white py-3 rounded-xl text-center font-bold shadow-lg animate-pulse cursor-pointer">
                                   Voir la carte
                                </div>
                                <p className="mt-6 text-[10px] text-gray-400 uppercase tracking-widest">Scanner pour commencer</p>
                            </div>

                            {/* Step 2: Menu Browse (Showing 6 Items) */}
                            <div className={`absolute inset-0 bg-gray-50 transition-opacity duration-500 flex flex-col ${activeStep === 2 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                                <div className="bg-white p-4 pb-2 shadow-sm z-10">
                                  <div className="flex justify-between items-center mb-4">
                                    <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold text-xs">B</div>
                                    <Search size={18} className="text-gray-400"/>
                                  </div>
                                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                                    <div className="bg-brand-600 text-white px-3 py-1 rounded-full text-xs whitespace-nowrap flex-shrink-0">Tout</div>
                                    <div className="bg-white border text-gray-500 px-3 py-1 rounded-full text-xs whitespace-nowrap flex-shrink-0">Burgers</div>
                                    <div className="bg-white border text-gray-500 px-3 py-1 rounded-full text-xs whitespace-nowrap flex-shrink-0">Pizzas</div>
                                    <div className="bg-white border text-gray-500 px-3 py-1 rounded-full text-xs whitespace-nowrap flex-shrink-0">Salades</div>
                                  </div>
                                </div>
                                
                                <div className="flex-1 overflow-y-auto p-3 space-y-3 pb-20 scroll-smooth">
                                  {foodImages.map((img, i) => (
                                    <div key={i} className="bg-white p-2 rounded-xl shadow-sm flex gap-3 transform transition hover:scale-[1.02]">
                                        <img src={img} alt="Plat" className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                                        <div className="flex-1 py-1 flex flex-col justify-between">
                                            <div>
                                              <div className="font-bold text-sm text-gray-800 leading-tight">Plat Délicieux {i+1}</div>
                                              <div className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">Ingrédients frais, sauce maison...</div>
                                            </div>
                                            <div className="flex justify-between items-center">
                                              <div className="text-accent-600 font-bold text-xs">{(10 + i * 2.5).toFixed(2)} €</div>
                                              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 text-xs">+</div>
                                            </div>
                                        </div>
                                    </div>
                                  ))}
                                </div>
                            </div>

                            {/* Step 3: Cart / Customization */}
                            <div className={`absolute inset-0 bg-white transition-opacity duration-500 ${activeStep === 3 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                                <div className="h-52 w-full relative">
                                  <img src={foodImages[0]} alt="Burger Detail" className="w-full h-full object-cover" />
                                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-full p-2 cursor-pointer shadow-sm">
                                    <ChevronDown size={20} className="rotate-90 text-gray-800" />
                                  </div>
                                </div>
                                <div className="p-5 -mt-6 bg-white rounded-t-3xl relative h-full flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                      <h4 className="text-xl font-bold text-gray-900">Classic Burger</h4>
                                      <p className="text-accent-600 font-bold text-lg">12.50 €</p>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed mb-4">Boeuf haché frais, cheddar affiné, laitue, tomates, oignons rouges, sauce maison.</p>
                                    
                                    <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                                        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Personnalisation</div>
                                        
                                        <div className="flex justify-between items-center p-3 border border-brand-100 rounded-xl bg-brand-50/30">
                                            <span className="text-sm font-medium text-gray-700">Oignons</span>
                                            <div className="flex items-center gap-3">
                                                <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-400"><Minus size={12}/></div>
                                                <span className="text-sm font-bold">0</span>
                                                <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-300"><Plus size={12}/></div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex justify-between items-center p-3 border border-gray-100 rounded-xl">
                                            <span className="text-sm font-medium text-gray-700">Supplément Fromage</span>
                                            <div className="w-5 h-5 border-2 border-brand-500 rounded bg-brand-500 flex items-center justify-center">
                                                <Check size={12} className="text-white" />
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-center p-3 border border-gray-100 rounded-xl">
                                            <span className="text-sm font-medium text-gray-700">Sauce Piquante</span>
                                            <div className="w-5 h-5 border-2 border-gray-200 rounded"></div>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                      <button className="w-full bg-brand-900 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-brand-800 transition flex justify-between px-6 items-center">
                                          <span>Ajouter au panier</span>
                                          <span>12.50 €</span>
                                      </button>
                                    </div>
                                </div>
                            </div>

                            {/* Step 4: WhatsApp */}
                            <div className={`absolute inset-0 bg-[#e5ddd5] transition-opacity duration-500 ${activeStep === 4 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                                <div className="bg-[#075e54] h-14 flex items-center px-4 text-white gap-3 pt-5 shadow-md z-10 relative">
                                   <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><Smartphone size={16}/></div>
                                   <span className="font-bold">Business 360</span>
                                </div>
                                <div className="p-4 space-y-4 pt-6 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-opacity-10 h-full">
                                    <div className="flex justify-end">
                                        <div className="bg-[#dcf8c6] p-3 rounded-lg rounded-tr-none shadow-sm max-w-[85%] text-sm">
                                            <p className="text-xs text-gray-800 leading-relaxed font-mono">
                                                📝 <strong>NOUVELLE COMMANDE</strong><br/>
                                                ----------------<br/>
                                                📍 <strong>Table : 04</strong><br/>
                                                👤 <strong>Client : Mehdi</strong><br/>
                                                ----------------<br/>
                                                1x Classic Burger (12.50€)<br/>
                                                &nbsp;&nbsp;<em>- Sans oignons</em><br/>
                                                &nbsp;&nbsp;<em>+ Supplément Fromage</em><br/>
                                                ----------------<br/>
                                                💰 <strong>TOTAL : 12.50 €</strong>
                                            </p>
                                            <span className="text-[9px] text-gray-500 block text-right mt-1">12:31 ✓✓</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-start">
                                        <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm max-w-[85%]">
                                            <p className="text-xs text-gray-800">
                                                Merci ! Votre commande est bien reçue et part en cuisine. 👨‍🍳
                                            </p>
                                            <span className="text-[9px] text-gray-500 block text-right mt-1">12:32</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Step 5: Success / Ticket (White BG + Reservation Code) */}
                            <div className={`absolute inset-0 bg-gray-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 ${activeStep === 5 ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                                
                                {/* Receipt Ticket Visual */}
                                <div className="w-full bg-white p-6 rounded-sm shadow-xl relative border-t-8 border-brand-900">
                                    {/* Jagged bottom edge using css clip-path or simple visual trick */}
                                    <div className="absolute -bottom-2 left-0 w-full h-4 bg-transparent bg-[radial-gradient(circle,transparent_50%,#fff_50%)] bg-[length:10px_10px] rotate-180"></div>
                                    
                                    <div className="text-center border-b-2 border-dashed border-gray-200 pb-6 mb-6">
                                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Check className="text-green-600 w-6 h-6" strokeWidth={3} />
                                        </div>
                                        <h4 className="text-xl font-bold text-gray-900 uppercase tracking-wider">Commande Validée</h4>
                                        <p className="text-gray-400 text-xs mt-1">12 Oct 2025 - 12:32</p>
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-xs uppercase font-bold">Code Réservation</span>
                                            <span className="text-brand-600 font-mono font-bold text-lg">#CMD-8832</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-xs uppercase font-bold">Table</span>
                                            <span className="text-gray-900 font-bold">04</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-xs uppercase font-bold">Total à payer</span>
                                            <span className="text-gray-900 font-bold text-xl">12.50 €</span>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 p-3 rounded text-center text-xs text-gray-500 leading-relaxed">
                                        Veuillez présenter ce code lors du paiement à la caisse ou au serveur.
                                    </div>
                                    
                                    <div className="mt-6 text-center">
                                         <p className="font-serif italic text-gray-400 text-xs">Merci de votre visite !</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Legend / Controls */}
                <div className="absolute bottom-0 lg:-bottom-8 flex gap-4 text-sm font-medium text-gray-400 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                   <div className="flex items-center gap-2">
                      <Smartphone size={16} className={activeStep === 2 || activeStep === 3 ? 'text-gray-400' : 'text-brand-600'} />
                      <span>Mobile</span>
                   </div>
                   <div className="w-px h-4 bg-gray-300"></div>
                   <div className="flex items-center gap-2">
                      <Tablet size={16} className={activeStep === 2 || activeStep === 3 ? 'text-brand-600' : 'text-gray-400'} />
                      <span>Tablette</span>
                   </div>
                </div>

            </div>

        </div>
      </div>
    </section>
  );
};