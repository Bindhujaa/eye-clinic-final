import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/eye_gallery_1.png",
  "/images/eye_gallery_2.png",
  "/images/eye_gallery_3.png",
  "/images/eye_gallery_4.png",
  "/images/eye_gallery_5.png",
  "/images/eye_gallery_6.png",
  "/images/eye_gallery_7.png",
  "/images/eye_gallery_8.png",
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white" id="gallery">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-4 text-slate-900">
          Our <span className="text-eyeTeal-900">Clinic Gallery</span>
        </h2>
        <p className="text-lg text-slate-600 font-medium text-center mb-12 max-w-2xl mx-auto">
          A glimpse into our state-of-the-art diagnostic facility and patient-centric clinic environment
        </p>
        
        <motion.div 
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.08 }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {images.map((src, index) => (
            <motion.div 
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
              }}
              whileHover={{ 
                y: -6, 
                scale: 1.02, 
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
              }}
              className="group relative overflow-hidden rounded-xl shadow-lg transition-all duration-350 cursor-pointer"
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="relative max-w-4xl w-full flex justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute -top-12 right-0 text-white text-3xl hover:text-eyeGold-400 transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                &times;
              </button>
              <img 
                src={selectedImage} 
                alt="Enlarged view" 
                className="max-h-[80vh] rounded-2xl w-auto max-w-full object-contain shadow-2xl border border-white/10"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;