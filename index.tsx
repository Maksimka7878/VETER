import React from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import Brands from './components/Brands';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Emergency from './components/Emergency';
import Doctors from './components/Doctors';
import Gallery from './components/Gallery';
import Appointment from './components/Appointment';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import Faq from './components/Faq';

const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Brands />
        <About />
        <Services />
        <Process />
        <Emergency />
        <Doctors />
        <Gallery />
        <Reviews />
        <Faq />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<App />);
}