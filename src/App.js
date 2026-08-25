import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CarsSection from './components/CarsSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [selectedCar, setSelectedCar] = useState(null);


  return (
    <div>
      <Navbar />
      <HeroSection />
      <CarsSection onBook={(car) => setSelectedCar(car)} />
      <ServicesSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
      <CtaBanner />
      <Footer />
      <BookingModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </div>
  );
}

export default App;