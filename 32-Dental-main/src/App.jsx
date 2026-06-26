import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';

// Common Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Home Page Components
import Hero from './components/Hero';
import AboutUs from './components/About';
import Treatments from './components/Treatments';
import AIVisionLab from './components/AIVisionLab';
import AIAssistant from './components/AIAssistant';
import CustomCursor from './components/CustomCursor';

// Treatment Detail Components
import Benefits from './components/Benefits';
import Steps from './components/Steps';
import FaqAccordion from './components/FaqAccordion';

// Treatment Detail Page
import TreatmentDetail from './components/TreatmentDetail';
import RecoverySection from './components/RecoverySection';
import EyeHealthMaintenance from './components/EyeHealthMaintenance';
import Gallery from './components/Gallery';
import ScrollToTop from './components/ScrollToTop';
import AppointmentModal from './components/AppointmentModal';

const App = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <Router>
      {/* Precision Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-eyeTeal-500 via-eyeGold-400 to-eyeTeal-600 z-[9999] origin-left"
        style={{ scaleX }}
      />
      
      {/* Interactive Lag-free Cursor */}
      <CustomCursor />
      
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* Home Route */}
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <Hero onBookAppointment={() => setIsBookingOpen(true)} />
              <AIVisionLab />
              <Treatments />
              <EyeHealthMaintenance />
              <AboutUs />
              <Gallery />
            </motion.div>
          }
        />

        {/* Treatment Detail Page */}
        <Route
          path="/treatment/:id"
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <TreatmentDetail />
              <Benefits />
              <Steps />
              <RecoverySection />
              <FaqAccordion />
            </motion.div>
          }
        />
      </Routes>
      <Footer />
      <AppointmentModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
      {/* Floating AI Chatbot Assistant */}
      <AIAssistant />
    </Router>
  );
};

export default App;

