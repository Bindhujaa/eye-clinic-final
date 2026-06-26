import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaClinicMedical, FaAward, FaUserMd } from 'react-icons/fa';

const doctors = [
  {
    name: "Dr. Anitha, MBBS, DO, MS",
    degree: "Ophthalmologist & Refractive Specialist",
    specialization: "Former Government Medical Officer & Senior Eye Surgeon",
    img: "/images/dr_anitha.png",
    experience: "18+ Years"
  }
];

const AboutUs = () => {
  return (
    <section className="bg-gradient-to-b from-eyeTeal-50 to-white py-20 px-4 sm:px-6 lg:px-8" id='about'>
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-xl md:text-2xl font-bold text-eyeGold-500 mb-3 tracking-widest uppercase">ABOUT OUR CLINIC</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Exceptional Eye Care <br className="hidden md:block" />
            <span className="text-eyeTeal-900">For Clear Vision</span>
          </h3>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              At Dr. Anitha's Eye Clinic, we combine cutting-edge ophthalmic technology with compassionate care to deliver outstanding eye services. Our medical team is dedicated to protecting, preserving, and restoring clear vision for every patient.
            </p>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { icon: <FaUserMd className="text-4xl text-eyeGold-500" />, value: "20,000+", label: "Happy Patients" },
            { icon: <FaEye className="text-4xl text-eyeGold-500" />, value: "18+", label: "Years Experience" },
            { icon: <FaClinicMedical className="text-4xl text-eyeGold-500" />, value: "100%", label: "Precision Diagnostics" },
            { icon: <FaAward className="text-4xl text-eyeGold-500" />, value: "4.9★", label: "Patient Rating" },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
              }}
              whileHover={{ 
                y: -8,
                scale: 1.03,
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
              }}
              className="bg-white p-6 rounded-xl shadow-md text-center border border-slate-100 transition-all cursor-default"
            >
              <div className="flex justify-center mb-3">{item.icon}</div>
              <h4 className="text-3xl font-extrabold text-slate-900 mb-2">{item.value}</h4>
              <p className="text-slate-600 font-semibold text-sm">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Meet Our Specialist */}
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Meet Our <span className="text-eyeTeal-900">Expert Surgeon</span>
          </h3>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium">
            Our highly qualified eye specialist is committed to providing you with the best possible diagnostic and surgical care.
          </p>
        </div>

        <div className="flex justify-center mb-20">
          {doctors.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
            >
              <div className="relative w-48 h-48 rounded-full border-4 border-eyeTeal-900 shadow-xl overflow-hidden group">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
              <div className="mt-6 text-center">
                <h4 className="text-2xl font-extrabold text-slate-900">{doc.name}</h4>
                <p className="text-eyeGold-500 font-bold mt-1 text-sm">{doc.degree}</p>
                {doc.specialization && (
                  <p className="text-slate-600 font-semibold mt-2 text-sm leading-relaxed">{doc.specialization}</p>
                )}
                <div className="mt-4 inline-block bg-eyeTeal-50 text-eyeTeal-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {doc.experience} Clinical Experience
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6">
                Why Choose <span className="text-eyeTeal-900">Dr. Anitha's Eye Clinic?</span>
              </h3>
              <ul className="space-y-4">
                {[
                  "Pain-free treatments with advanced surgical techniques",
                  "State-of-the-art diagnostic and micro-incision tools",
                  "Personalized care plans tailored to your visual needs",
                  "Warm, comfortable, and professional clinic environment",
                  "Highly experienced former Government Eye Specialist"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-eyeGold-500 mr-3 mt-1 font-bold text-lg">✓</span>
                    <span className="text-slate-600 font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden md:block bg-[url('https://images.unsplash.com/photo-1579684389782-64d84b5e9053?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;