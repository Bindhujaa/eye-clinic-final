import React from 'react';
import { FaPhoneAlt, FaMapMarkerAlt, FaClock, FaEye, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = ({ onBookAppointment }) => {
  const clinicLogo = "/images/eye_clinic_logo.png";
  const PHONE_NUMBER = "+918608463206"; 

  const handleCallNow = () => {
    window.location.href = `tel:${PHONE_NUMBER}`;
  };

  const handleMap = () => {
    window.open("https://maps.app.goo.gl/AuegnSWRQjwLoCeo6", "_blank");
  };

  return (
    <div className="bg-gradient-to-b from-eyeTeal-50 to-white min-h-screen font-sans overflow-hidden pt-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 flex flex-col lg:flex-row items-center gap-8 md:gap-16">
        
        {/* Left Side: Portrait Graphic */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-[50%] relative flex justify-center"
        >
          <div className="relative w-full max-w-[500px]">
            {/* Background Blob Rings */}
            <div className="absolute inset-0 -z-0">
              <div className="absolute top-0 left-0 w-48 h-48 bg-eyeTeal-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
              <div className="absolute bottom-4 right-0 w-48 h-48 bg-eyeGold-100 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-2000"></div>
            </div>

            <div className="relative z-10 p-4 md:p-6">
              <div className="relative overflow-hidden rounded-full shadow-2xl border-4 border-white bg-white aspect-square flex items-center justify-center">
                <img
                  src={clinicLogo}
                  alt="Dr. Anitha's Eye Clinic Logo"
                  className="w-full h-full object-cover transform transition-all duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>
            
            {/* Experience Floating Badge */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ 
                scale: 1,
                y: [0, -10, 0]
              }}
              transition={{ 
                scale: { delay: 0.5, type: "spring" },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
              }}
              className="absolute -bottom-4 -right-2 md:-bottom-6 md:right-2 bg-eyeTeal-900 text-white px-5 py-3 rounded-xl shadow-xl z-20 border-2 border-eyeGold-400"
            >
              <div className="text-lg md:text-xl font-bold flex items-center gap-2">
                <FaEye className="text-eyeGold-300" /> 
                <span className="text-eyeGold-300">18+ Years</span>
              </div>
              <div className="text-xs text-gray-200 font-semibold mt-0.5">Government Eye Specialist</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side: Text & Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-[50%] text-center lg:text-left space-y-6 md:space-y-8"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-eyeTeal-100 text-eyeTeal-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 bg-eyeTeal-900 rounded-full animate-ping"></span>
              Advanced Eye Care Center
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Dr. Anitha's <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-eyeTeal-900 to-eyeTeal-700">Eye Clinic</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-eyeGold-500 tracking-wide uppercase">
              Clear Vision. <br className="sm:hidden" /> Compassionate Care.
            </h2>
            <p className="text-base md:text-lg text-slate-600 font-medium max-w-lg mx-auto lg:mx-0">
              Your eyes deserve the best care. Experience top-tier, pain-free ophthalmic services delivered by a highly experienced clinical specialist.
            </p>
          </div>

          {/* Credentials Card */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="bg-white p-5 rounded-xl shadow-md border-t-4 border-eyeGold-400 inline-block text-left max-w-xs md:max-w-md w-full border border-gray-100"
          >
            <h3 className="text-xl font-extrabold text-slate-800">Dr. Anitha, MBBS, DO, MS</h3>
            <p className="text-sm text-eyeTeal-900 font-bold mt-1">Ophthalmologist & Refractive Specialist</p>
            <p className="text-xs text-gray-500 mt-0.5">Former Government Medical Officer & Eye Surgeon</p>
          </motion.div>

          {/* Address & Hours Container */}
          <div className="flex items-start gap-4 text-slate-800 bg-white p-5 rounded-xl shadow-md border border-gray-100 text-left max-w-md mx-auto lg:mx-0 cursor-pointer hover:shadow-lg transition-shadow" onClick={handleMap}>
            <div className="bg-eyeTeal-900 p-3 rounded-full text-white flex-shrink-0 border border-eyeGold-400/20">
              <FaMapMarkerAlt className="text-xl text-eyeGold-300" />
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-xs text-gray-500 uppercase tracking-wider">Clinic Location</p>
              <p className="font-extrabold text-slate-900 text-base leading-snug">
                Opposite to State Bank of India, Attur, Salem
              </p>
              <div className="flex items-center gap-2 mt-2 text-slate-500">
                <FaClock className="text-eyeGold-500 text-sm" />
                <span className="text-xs font-semibold text-gray-600">Open Daily: 9:30 AM - 9:30 PM</span>
              </div>
            </div>
          </div>

          {/* Call Action Button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center lg:justify-start">
            <motion.button 
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookAppointment}
              className="bg-gradient-to-r from-eyeTeal-900 to-eyeTeal-800 hover:from-eyeTeal-800 hover:to-eyeTeal-700 text-white font-bold py-4 px-8 rounded-full transition duration-300 shadow-lg flex items-center justify-center gap-2 text-lg border border-eyeGold-400/20 cursor-pointer"
            >
              <FaCalendarAlt className="text-eyeGold-300 animate-bounce" />
              <span>Book Appointment Today</span>
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                document.getElementById('ai-vision-lab')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white hover:bg-slate-50 text-eyeTeal-900 font-bold py-4 px-8 rounded-full transition duration-300 shadow-md flex items-center justify-center gap-2 text-lg border-2 border-eyeTeal-900/10 cursor-pointer"
            >
              <span className="text-eyeGold-500 font-bold">✨ AI Vision Lab</span>
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Hero;