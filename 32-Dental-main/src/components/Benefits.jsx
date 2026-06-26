import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaEye, 
  FaGlasses, 
  FaSearch, 
  FaShieldAlt, 
  FaBolt, 
  FaUserCheck, 
  FaTint, 
  FaSmile, 
  FaExpandArrowsAlt, 
  FaHeartbeat, 
  FaDesktop, 
  FaGraduationCap 
} from 'react-icons/fa';

const iconMap = {
  "https://img.icons8.com/ios/100/visible.png": <FaEye className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/ophthalmology.png": <FaEye className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/flash-on.png": <FaBolt className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/checked-user-male.png": <FaUserCheck className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/eye-drops.png": <FaTint className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/shield.png": <FaShieldAlt className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/face-id.png": <FaSmile className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/length-width.png": <FaExpandArrowsAlt className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/glasses.png": <FaGlasses className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/search.png": <FaSearch className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/pulse.png": <FaHeartbeat className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/monitor.png": <FaDesktop className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />,
  "https://img.icons8.com/ios/100/graduation-cap.png": <FaGraduationCap className="text-eyeTeal-900 text-3xl group-hover:text-eyeTeal-950 transition-colors duration-300" />
};

const benefitsData = {
  '0': {
    heading: 'Benefits of Cataract Surgery',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Improved Clarity',
        description: 'Restores bright, clear, and sharp vision, resolving cloudy sight.',
        alt: 'Eye icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/ophthalmology.png",
        title: 'Premium IOLs',
        description: 'Enjoy premium foldable intraocular lenses that match your eyes.',
        alt: 'Lens icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/flash-on.png",
        title: 'Laser Precision',
        description: 'Micro-incision sutureless technique ensures safety and precision.',
        alt: 'Precision icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/checked-user-male.png",
        title: 'Quick Recovery',
        description: 'Sutureless procedures allow patients to return to work quickly.',
        alt: 'Recovery icon'
      }
    ]
  },
  '1': {
    heading: 'Importance of Pterygium Treatment',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/eye-drops.png",
        title: 'Redness Relief',
        description: 'Eliminates chronic redness, burning, and gritty sensations.',
        alt: 'Drops icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Corneal Protection',
        description: 'Prevents the growth from distorting corneal curvature.',
        alt: 'Cornea icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Autograft Security',
        description: 'Sutureless graft reduces recurrence rates to less than 5%.',
        alt: 'Shield icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/face-id.png",
        title: 'Aesthetic Healing',
        description: 'Restores a clean, clear, and natural look to your eyeball.',
        alt: 'Face icon'
      }
    ]
  },
  '2': {
    heading: 'Benefits of Digital Eye Strain Treatment',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Relieves Fatigue',
        description: 'Reduces binocular muscle strain, screen headaches, and fatigue.',
        alt: 'Eye icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/ophthalmology.png",
        title: 'Blue Light Filters',
        description: 'Filters high-energy visible light to prevent sleep cycle disruption.',
        alt: 'Lens filter icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/eye-drops.png",
        title: 'Dry Eye Relief',
        description: 'Restores tear film quality and provides long-lasting comfort.',
        alt: 'Lubricant icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/length-width.png",
        title: 'Workplace Comfort',
        description: 'Lenses optimized specifically for computer reading distance.',
        alt: 'Distance icon'
      }
    ]
  },
  '3': {
    heading: 'Advantages of LASIK & SMILE PRO',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/glasses.png",
        title: 'Glasses Freedom',
        description: 'Permanently eliminate dependency on glasses or contact lenses.',
        alt: 'Glasses icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Rapid Results',
        description: 'Significant vision improvements are noticed within 24 hours.',
        alt: 'Eye icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/flash-on.png",
        title: 'Flapless Laser',
        description: 'SMILE PRO uses a sub-2mm incision and takes only 10 seconds.',
        alt: 'Laser icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/checked-user-male.png",
        title: 'Maximum Safety',
        description: 'Minimal risk of dry eyes and corneal flap displacement.',
        alt: 'Safety icon'
      }
    ]
  },
  '4': {
    heading: 'Why Comprehensive Eye Exams Matter',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/search.png",
        title: 'Early Detection',
        description: 'Identifies asymptomatic conditions like glaucoma and tear risks.',
        alt: 'Search icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Correct Diagnosis',
        description: 'Resolves unexplained headaches, eye strain, and blurriness.',
        alt: 'Diagnosis icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/pulse.png",
        title: 'Health Indicator',
        description: 'Retina checks can early detect diabetes and hypertension.',
        alt: 'Pulse icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Preserves Sight',
        description: 'Provides proactive clinical options before damage occurs.',
        alt: 'Shield icon'
      }
    ]
  },
  '5': {
    heading: 'Benefits of Vision Testing & Refraction',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/glasses.png",
        title: 'Sharp Reading',
        description: 'Instantly improves reading, screen view, and night driving.',
        alt: 'Glasses icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'No Eye Strain',
        description: 'Stops squinting, eye fatigue, and daily reading headaches.',
        alt: 'Eye icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/monitor.png",
        title: 'Custom Prescriptions',
        description: 'Lenses optimized for computer tasks and near reading.',
        alt: 'Monitor icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/graduation-cap.png",
        title: 'Learning Support',
        description: 'Ensures poor sight does not restrict a child\'s development.',
        alt: 'Cap icon'
      }
    ]
  },
  '6': {
    heading: 'Benefits of Diabetic Retinopathy Screening',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/search.png",
        title: 'Early Alert',
        description: 'Detects macular edema and leaks long before sight changes.',
        alt: 'Search icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Prevents Blindness',
        description: 'Timely laser screening prevents severe irreversible damage.',
        alt: 'Shield icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/monitor.png",
        title: 'Fundus Records',
        description: 'High-quality digital retinal photos track changes accurately.',
        alt: 'Retina photo icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/checked-user-male.png",
        title: 'Medical Sync',
        description: 'Retina health records are synchronized with your physician.',
        alt: 'Physician icon'
      }
    ]
  },
  '7': {
    heading: 'Importance of Retinal Vascular Screening',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/pulse.png",
        title: 'Vessel Assessment',
        description: 'Only location in the body to evaluate blood vessels directly.',
        alt: 'Pulse icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Risk Mitigation',
        description: 'Identifies systemic indicators for stroke or heart disease.',
        alt: 'Shield icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/checked-user-male.png",
        title: 'Primary Physician Sync',
        description: 'Retinal checks assist in managing antihypertensive dosage.',
        alt: 'Physician icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Preserves Vision',
        description: 'Prevents severe vascular occlusions (retinal strokes).',
        alt: 'Eye icon'
      }
    ]
  },
  '8': {
    heading: 'Emergency Eye Care Advantages',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/eye-drops.png",
        title: 'Prevents Scarring',
        description: 'Urgent corneal debridement reduces scarring on visual axis.',
        alt: 'Drops icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Infection Control',
        description: 'Sterile extraction and immediate antibiotics protect the cornea.',
        alt: 'Shield icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/face-id.png",
        title: 'Cosmetic Repairs',
        description: 'Eyelid suturing ensures natural lid contour and tear drainage.',
        alt: 'Face icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Pain Relief',
        description: 'Local drops and bandage lenses bring immediate comfort.',
        alt: 'Comfort icon'
      }
    ]
  },
  '11': {
    heading: 'Benefits of Professional Stye Treatment',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/eye-drops.png",
        title: 'Swelling Relief',
        description: 'Quickly relieves acute pain, localized heat, and lid swelling.',
        alt: 'Drops icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Infection Control',
        description: 'Prescription antibiotics stop local bacterial spread.',
        alt: 'Shield icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/face-id.png",
        title: 'Cosmetic Recovery',
        description: 'Resolves persistent firm lumps (chalazions) effectively.',
        alt: 'Face icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/checked-user-male.png",
        title: 'Prevents Regrowth',
        description: 'Lid scrubs and margin hygiene prevent future blocks.',
        alt: 'Check icon'
      }
    ]
  },
  '9': {
    heading: 'Advantages of Early Disease Diagnosis',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/shield.png",
        title: 'Protects Optic Nerve',
        description: 'Preserves visual fields from silent glaucoma damage.',
        alt: 'Shield icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/eye-drops.png",
        title: 'Dry Eye Relief',
        description: 'Lubricating drop regimens restore tear film and comfort.',
        alt: 'Drops icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/search.png",
        title: 'Early Glaucoma Check',
        description: 'Accurate eye pressure audits flag risk indicators early.',
        alt: 'Search icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/visible.png",
        title: 'Infection Defense',
        description: 'Differentiates viral/bacterial conjunctivitis for proper care.',
        alt: 'Eye icon'
      }
    ]
  },
  '10': {
    heading: 'Why Choose Our Prescription Lenses',
    items: [
      {
        icon: "https://img.icons8.com/ios/100/glasses.png",
        title: 'Thin Lenses',
        description: 'High-index lens materials minimize weight for high power.',
        alt: 'Glasses icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/ophthalmology.png",
        title: 'Coating Filters',
        description: 'Anti-glare, blue-cut, and transition features protect sight.',
        alt: 'Filters icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/face-id.png",
        title: 'Curated Frames',
        description: 'Durable, lightweight, and hypoallergenic designer frames.',
        alt: 'Frame icon'
      },
      {
        icon: "https://img.icons8.com/ios/100/checked-user-male.png",
        title: 'Pupil Alignment',
        description: 'Pupillary distance measurements prevent prism strains.',
        alt: 'PD alignment icon'
      }
    ]
  }
};

const Benefits = () => {
  const { id } = useParams();
  const treatmentBenefits = benefitsData[id];

  if (!treatmentBenefits) {
    return null;
  }

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-16 bg-gradient-to-b from-white to-eyeTeal-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            {treatmentBenefits.heading}
          </h2>
          <div className="w-20 h-1 bg-eyeGold-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex justify-center">
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full"
          >
            {treatmentBenefits.items.map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                }}
                className="group flex justify-center h-full w-full"
              >
                <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2.5 border border-gray-105/60 w-full max-w-xs">
                  <div className="p-6 text-center h-full flex flex-col justify-between">
                    <div>
                      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-eyeTeal-50 flex items-center justify-center group-hover:bg-eyeGold-100 transition-colors duration-300">
                        {iconMap[item.icon] ? (
                          iconMap[item.icon]
                        ) : (
                          <img 
                            src={item.icon} 
                            alt={item.alt} 
                            className="w-12 h-12 object-contain"
                          />
                        )}
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-800 mb-3">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 flex-grow text-sm font-semibold">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Benefits;
