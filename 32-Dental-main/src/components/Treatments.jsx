import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaGlasses, FaSearch, FaFileMedical, FaLaptop, FaHospitalSymbol } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const iconMap = {
  FaEye: <FaEye className="text-eyeTeal-900 text-2xl" />,
  FaGlasses: <FaGlasses className="text-eyeTeal-900 text-2xl" />,
  FaSearch: <FaSearch className="text-eyeTeal-900 text-2xl" />,
  FaFileMedical: <FaFileMedical className="text-eyeTeal-900 text-2xl" />,
  FaLaptop: <FaLaptop className="text-eyeTeal-900 text-2xl" />,
  FaHospitalSymbol: <FaHospitalSymbol className="text-eyeTeal-900 text-2xl" />,
};

const treatments = [
  {
    title: 'Cataract Evaluation & Cataract Surgery',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
    description: 'Advanced Micro-Incision Cataract Surgery (MICS) with premium foldable lens implantation for crystal clear vision.',
    iconName: 'FaEye',
  },
  {
    title: 'Pterygium Treatment',
    image: '/images/pterygium_treatment.png',
    description: 'Expert surgical removal and conjunctival autografting to prevent recurrence and restore smooth corneal surface.',
    iconName: 'FaEye',
  },
  {
    title: 'Digital Eye Strain Treatment',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
    description: 'Therapeutic plans, personalized advice, and customized computer glasses to relieve dry eyes and fatigue.',
    iconName: 'FaLaptop',
  },
  {
    title: 'LASIK & SMILE PRO',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    description: 'Advanced laser vision correction procedures to permanently eliminate dependency on spectacles and contact lenses.',
    iconName: 'FaEye',
  },
  {
    title: 'Comprehensive Eye Examination',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
    description: 'Detailed evaluation of visual acuity, refractive errors, intraocular pressure, and thorough retina assessment.',
    iconName: 'FaSearch',
  },
  {
    title: 'Vision Testing & Eye Checkup',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80',
    description: 'Routine eye checkups and accurate prescription analysis for spectacles, contact lenses, and vision aids.',
    iconName: 'FaGlasses',
  },
  {
    title: 'Diabetic Retinopathy Screening',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80',
    description: 'Specialized fundus screening to detect early stages of Diabetic Retinopathy and protect your sight.',
    iconName: 'FaFileMedical',
  },
  {
    title: 'Hypertensive Retinopathy Screening',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    description: 'Thorough retinal blood vessel screening to evaluate changes caused by high blood pressure.',
    iconName: 'FaFileMedical',
  },
  {
    title: 'Foreign Body Removal & Lid Suturing',
    image: '/images/foreign_body_removal.png',
    description: 'Emergency extraction of corneal/conjunctival foreign bodies and cosmetic eyelid laceration repairs.',
    iconName: 'FaHospitalSymbol',
  },
  {
    title: 'Diagnosis & Treatment of Common Eye Diseases',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80',
    description: 'Expert management of glaucoma, dry eyes, allergic conjunctivitis, and severe corneal infections.',
    iconName: 'FaEye',
  },
  {
    title: 'Spectacle Frames & Prescription Lenses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
    description: 'A wide collection of premium, durable optical frames and custom-crafted prescription lenses for everyday comfort.',
    iconName: 'FaGlasses',
  },
  {
    title: 'Stye Treatment',
    image: '/images/stye_treatment.png',
    description: 'Effective medical therapies, warm compresses, or minor drainage for persistent eyelid styes and chalazions.',
    iconName: 'FaHospitalSymbol',
  }
];

const Treatments = () => {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const handleLearnMore = (treatment, index) => {
    const { title, description, image, iconName } = treatment;
    navigate(`/treatment/${index}`, {
      state: { title, description, image, iconName }
    });
  };

  const visibleTreatments = showAll ? treatments : treatments.slice(0, 6);

  return (
    <section className="bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9] py-20 px-4 sm:px-6 lg:px-8" id='treatment'>
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-extrabold text-eyeGold-500 uppercase tracking-widest mb-2">OUR SERVICES</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Comprehensive <span className="text-eyeTeal-900 font-extrabold">Eye Treatments</span>
          </h3>
          <div className="w-24 h-1 bg-eyeGold-400 mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-600 font-medium">
            We offer specialized clinic and surgical ophthalmology services using state-of-the-art diagnostic and laser equipment.
          </p>
        </motion.div>

        {/* Treatment Cards Grid */}
        <motion.div 
          key={showAll ? 'all' : 'some'}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visibleTreatments.map((treatment, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
              }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
              }}
              className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 border border-slate-100 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-slate-900 group">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 opacity-90"
                    loading="lazy"
                  />
                  {/* Floating Icon */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-md border border-eyeGold-400/20">
                    {iconMap[treatment.iconName] || <FaEye className="text-eyeTeal-900 text-xl" />}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h4 className="text-xl font-bold text-slate-900 tracking-wide line-clamp-1">
                    {treatment.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium line-clamp-3">
                    {treatment.description}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => handleLearnMore(treatment, index)}
                  className="w-full bg-eyeTeal-50 hover:bg-eyeTeal-900 hover:text-white text-eyeTeal-900 border border-eyeTeal-900/10 font-bold py-3 px-4 rounded-xl transition duration-300 text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Learn More Detail
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        {treatments.length > 6 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-gradient-to-r from-eyeTeal-900 to-eyeTeal-800 hover:from-eyeTeal-800 hover:to-eyeTeal-700 text-white font-bold py-3.5 px-8 rounded-full shadow-md hover:shadow-lg transition duration-300 tracking-wider text-sm border border-eyeGold-400/20"
            >
              {showAll ? 'Show Less' : 'View All Services'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Treatments;
export { treatments }; // Export to reuse titles/images in other components
