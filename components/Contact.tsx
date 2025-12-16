import React, { useState } from 'react';
import { Phone, Mail, Send, MessageCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to WhatsApp with specific number +21699570001
    const waMessage = `Bonjour Business 360, je suis intéressé par le Pack Menu Digital.
    
👤 Nom: ${formData.name}
📞 Tel: ${formData.phone}
📧 Email: ${formData.email}

Message: ${formData.message}`;

    const waUrl = `https://wa.me/21699570001?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-900 mb-4">
            Prêt à digitaliser votre menu ?
          </h2>
          <p className="text-xl text-gray-500">
            Contactez-nous dès maintenant et offrez à vos clients une expérience moderne et fluide.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Nos Coordonnées</h3>
              <div className="space-y-6">
                <a href="https://wa.me/21699570001" target="_blank" rel="noreferrer" className="flex items-center p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group">
                  <div className="bg-green-500 p-3 rounded-full text-white mr-4 shadow-md group-hover:scale-110 transition-transform">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-semibold">WhatsApp (Rapide)</p>
                    <p className="text-lg font-bold text-gray-900">+216 99 57 00 01</p>
                  </div>
                </a>

                <a href="mailto:business360tn@pm.me" className="flex items-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group">
                  <div className="bg-blue-500 p-3 rounded-full text-white mr-4 shadow-md group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-semibold">Email</p>
                    <p className="text-lg font-bold text-gray-900">business360tn@pm.me</p>
                  </div>
                </a>

                <div className="flex items-center p-4 bg-gray-50 rounded-xl">
                  <div className="bg-gray-700 p-3 rounded-full text-white mr-4 shadow-md">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-semibold">Téléphone</p>
                    <p className="text-lg font-bold text-gray-900">+216 99 57 00 01</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-10 bg-brand-900 rounded-xl p-6 text-center">
              <p className="text-accent-500 font-bold uppercase tracking-widest text-sm mb-2">Notre Promesse</p>
              <p className="text-white text-xl font-serif italic">"Votre business, notre écosystème digital."</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-accent-500">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition"
                  placeholder="Votre nom ou nom de l'établissement"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition"
                    placeholder="+221..."
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition"
                    placeholder="contact@exemple.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optionnel)</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition"
                  placeholder="Posez vos questions ici..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center px-8 py-4 text-lg font-bold text-white bg-accent-500 rounded-lg hover:bg-accent-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 transition-all shadow-lg shadow-accent-500/30"
              >
                Envoyer ma demande <Send className="ml-2 w-5 h-5" />
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                En cliquant, vous serez redirigé vers WhatsApp pour finaliser l'échange.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};