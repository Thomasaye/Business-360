import React from 'react';
import { Header } from './components/Header';
import { Process } from './components/Process';
import { Benefits } from './components/Benefits';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-accent-200 selection:text-accent-900">
      <Header />
      <main>
        <Process />
        <Benefits />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;