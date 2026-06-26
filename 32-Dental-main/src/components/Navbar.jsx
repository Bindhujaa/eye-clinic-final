import React, { useState, useEffect } from 'react';
import { FaPhoneAlt, FaMapMarkerAlt, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCall = () => {
    window.location.href = "tel:+918608463206";
  };

  const handleMap = () => {
    window.open("https://maps.app.goo.gl/AuegnSWRQjwLoCeo6", "_blank"); // Standard map location or custom
  };

  const navItems = [
    { name: 'HOME', href: '/' },
    { 
      name: 'SERVICES', 
      href: '#treatment',
      submenu: [
        { name: 'Cataract Surgery', href: '/treatment/0' },
        { name: 'Pterygium Surgery', href: '/treatment/1' },
        { name: 'LASIK & SMILE PRO', href: '/treatment/2' },
        { name: 'Comprehensive Eye Exam', href: '/treatment/3' },
        { name: 'Digital Eye Strain', href: '/treatment/4' },
      ]
    },
    { name: 'ABOUT US', href: '#about' },
    { name: 'GALLERY', href: '#gallery' },
  ];

  const handleClick = (item, e) => {
    if (item.submenu) return; // Allow submenu interaction
    
    // Check if we are on details page
    if (window.location.pathname !== '/') {
      return; // Use default link behavior to go home
    }

    e.preventDefault();
    if (item.name === "GALLERY") {
      document.getElementById("gallery")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else if (item.name === "ABOUT US") {
      document.getElementById('about')?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else if (item.name === "HOME") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <div className={`w-full flex justify-center fixed top-0 z-50 transition-all duration-300 ${scrolled ? 'py-0 bg-transparent backdrop-blur-md' : 'py-4 bg-transparent'}`}>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`bg-eyeTeal-950/95 text-white px-6 py-3 rounded-full w-full max-w-7xl shadow-xl flex items-center justify-between border border-eyeGold-400/20 ${scrolled ? 'scale-95' : 'scale-100'} transition-transform duration-300`}
      >
        {/* Branding Logo */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => window.location.href = '/'}
        >
          <img
            src="/images/eye_clinic_logo.png"
            alt="Dr. Anitha's Eye Clinic Logo"
            className="w-10 h-10 object-contain rounded-full border border-eyeGold-300"
          />
          <span className="font-bold text-lg md:text-xl tracking-wide bg-gradient-to-r from-white to-eyeGold-200 bg-clip-text text-transparent">
            DR. ANITHA'S EYE CLINIC
          </span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 text-sm font-semibold items-center relative">
          {navItems.map((item, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <div 
                key={index} 
                className="relative py-2 px-3"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <a 
                  href={item.href} 
                  className="hover:text-eyeGold-200 flex items-center gap-1 transition-colors duration-200 tracking-wider relative z-10"
                  onClick={(e) => handleClick(item, e)}
                >
                  {item.name}
                  {item.submenu && <FaChevronDown className={`w-2.5 h-2.5 ml-0.5 transition-transform duration-300 ${isHovered ? 'rotate-180 text-eyeGold-300' : ''}`} />}
                </a>

                {/* Sliding active pill indicator */}
                {isHovered && (
                  <motion.div
                    layoutId="navbarHoverPill"
                    className="absolute inset-0 bg-white/10 rounded-full z-0 border border-white/5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}

                {/* Submenu with animate-presence entry */}
                <AnimatePresence>
                  {item.submenu && isHovered && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-0 top-full mt-2 w-56 bg-[#064e5c] border border-eyeGold-400/40 rounded-xl shadow-2xl py-2.5 z-50 animate-none"
                    >
                      {item.submenu.map((subItem, subIndex) => (
                        <a 
                          key={subIndex} 
                          href={subItem.href}
                          className="block px-4 py-2.5 text-white hover:bg-eyeGold-500 hover:text-white transition-colors text-xs font-bold border-b border-white/10 last:border-b-0"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Desktop Contact Callouts */}
        <div className="hidden md:flex items-center gap-4 text-sm font-semibold">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-eyeGold-500 hover:bg-eyeGold-600 px-4 py-2 rounded-full cursor-pointer transition-colors shadow-md border border-eyeGold-400/30"
            onClick={handleCall}
          >
            <FaPhoneAlt className="text-white" />
            <span className="text-white font-bold tracking-wider">86084 63206</span>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="p-2 rounded-full bg-eyeTeal-900 border border-eyeGold-400/30 hover:bg-eyeGold-500 cursor-pointer transition-colors"
            onClick={handleMap}
          >
            <FaMapMarkerAlt className="text-white" />
          </motion.div>
        </div>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full mt-2 w-[calc(100%-2rem)] mx-4 bg-eyeTeal-950/95 border border-eyeGold-400/30 rounded-2xl shadow-xl py-4 px-6 z-40 backdrop-blur-md"
          >
            {navItems.map((item, index) => (
              <div key={index} className="mb-2">
                <a 
                  href={item.href} 
                  className="block py-3 text-white font-bold hover:text-eyeGold-300 transition-colors border-b border-eyeTeal-900"
                  onClick={(e) => {
                    if (item.submenu) return;
                    handleClick(item, e);
                  }}
                >
                  {item.name}
                </a>
                {item.submenu && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.submenu.map((subItem, subIndex) => (
                      <a 
                        key={subIndex} 
                        href={subItem.href}
                        className="block py-2 text-gray-300 hover:text-white transition-colors text-sm font-semibold"
                        onClick={() => setIsOpen(false)}
                      >
                        • {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-eyeTeal-900">
              <div className="flex items-center gap-2 cursor-pointer" onClick={handleCall}>
                <FaPhoneAlt className="text-eyeGold-300 animate-pulse" />
                <span className="text-white font-bold text-sm tracking-wider">86084 63206</span>
              </div>
              <div className="p-2.5 rounded-full bg-eyeTeal-900 border border-eyeGold-400/20" onClick={handleMap}>
                <FaMapMarkerAlt className="text-white" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;