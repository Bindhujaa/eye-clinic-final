import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const recoveryData = {
  '0': {
    heading: 'Cataract Surgery Aftercare & Recovery',
    content: [
      {
        title: 'Manage Post-Op Discomfort',
        description: 'Mild grittiness, watering, or glare sensitivity is normal. Avoid rubbing or pressing the eye.',
      },
      {
        title: 'Eye Drops Schedule',
        description: 'Use antibiotic and anti-inflammatory eye drops exactly as prescribed by Dr. Anitha.',
      },
      {
        title: 'Avoid Physical Strain',
        description: 'Refrain from heavy lifting, bending forward, swimming, or getting soap in the eye for 2 weeks.',
      },
    ]
  },
  '1': {
    heading: 'Pterygium Surgery Recovery Guidelines',
    content: [
      {
        title: 'Expected Symptoms',
        description: 'Mild grittiness, redness, and watering are normal for the first 3 to 5 days after surgery.',
      },
      {
        title: 'Protect the Autograft',
        description: 'Avoid rubbing or rubbing near the eye, which can displace the graft attached with fibrin glue.',
      },
      {
        title: 'Wear Sunglasses',
        description: 'Always wear UV-blocking sunglasses outdoors to protect the healing cornea and prevent recurrence.',
      },
    ]
  },
  '2': {
    heading: 'Aftercare for Digital Eye Strain',
    content: [
      {
        title: 'Follow the 20-20-20 Rule',
        description: 'Every 20 minutes, take a 20-second break and look at something 20 feet away to relax eye muscles.',
      },
      {
        title: 'Optimize Workspace',
        description: 'Set screen 20-26 inches away, slightly below eye level, and reduce glare with diffuse lighting.',
      },
      {
        title: 'Lubricate Regularly',
        description: 'Apply preservative-free artificial tears 3-4 times a day or when you feel dryness or fatigue.',
      },
    ]
  },
  '3': {
    heading: 'Post-Op Rules for LASIK & SMILE PRO',
    content: [
      {
        title: 'Rest the First 6 Hours',
        description: 'Keep eyes closed as much as possible on day 1. Sleep with protective goggles to prevent rubbing.',
      },
      {
        title: 'Strictly No Rubbing',
        description: 'Do not rub your eyes for at least 1 month. Avoid water splashes or makeup in eyes for 1 week.',
      },
      {
        title: 'Follow-up Visits',
        description: 'Attend scheduled reviews on Day 1, Week 1, and Month 1 to monitor visual adaptation.',
      },
    ]
  },
  '4': {
    heading: 'Post-Examination Eye Dilation Recovery',
    content: [
      {
        title: 'Near Vision Blurriness',
        description: 'Pupil-dilating drops cause blurry reading vision and light sensitivity for 3 to 4 hours.',
      },
      {
        title: 'Do Not Drive',
        description: 'Driving is unsafe while pupils are dilated. Arrange for someone to drive you home.',
      },
      {
        title: 'Use UV Protection',
        description: 'Wear sunglasses outdoors immediately after the exam to prevent glare and protect your retina.',
      },
    ]
  },
  '5': {
    heading: 'Adapting to New Lenses & Spectacles',
    content: [
      {
        title: 'Adaptation Period',
        description: 'It can take 3-7 days for your brain to adapt to a new power prescription or lens design.',
      },
      {
        title: 'Mild Symptoms are Normal',
        description: 'Slight depth distortion or dizziness can occur initially. Avoid operating machinery if affected.',
      },
      {
        title: 'Lens Care Hygiene',
        description: 'Clean lenses with microfiber cloth and specialized lens spray. Never wipe lenses when dry.',
      },
    ]
  },
  '6': {
    heading: 'Retinopathy Aftercare & Blood Sugar control',
    content: [
      {
        title: 'Dilation Effects',
        description: 'Pupils remain dilated for a few hours. Rest your eyes and avoid direct sun glare.',
      },
      {
        title: 'Maintain Stable Blood Sugar',
        description: 'Control blood glucose, blood pressure, and lipids carefully to slow retinopathy progression.',
      },
      {
        title: 'Annual Retina Scans',
        description: 'Schedule fundus screening once a year, or more frequently if retinopathy lesions are detected.',
      },
    ]
  },
  '7': {
    heading: 'Hypertensive Retinopathy Care Guidelines',
    content: [
      {
        title: 'Dilated Vision Recovery',
        description: 'Light sensitivity and mild blurriness will wear off within 3 to 4 hours.',
      },
      {
        title: 'Manage Blood Pressure',
        description: 'Work with your cardiologist to keep blood pressure under control to prevent vessel damage.',
      },
      {
        title: 'Regular Checks',
        description: 'Attend annual vascular retina scans to evaluate systemic vascular target organ status.',
      },
    ]
  },
  '8': {
    heading: 'Emergency Post-Extraction & Lid Aftercare',
    content: [
      {
        title: 'Strict Medication Compliance',
        description: 'Apply antibiotic eye drops/ointments exactly as directed to prevent severe corneal ulcers.',
      },
      {
        title: 'Lid Suture Hygiene',
        description: 'Keep the eyelid wound clean and dry. Avoid touching sutures or rubbing the eyelids.',
      },
      {
        title: 'Suture Removal',
        description: 'Eyelid sutures are delicate and will be removed in-office within 5 to 7 days.',
      },
    ]
  },
  '11': {
    heading: 'Home Care Instructions for Styes',
    content: [
      {
        title: 'Warm Moist Compresses',
        description: 'Apply a warm, clean compress for 10-15 minutes, 3-4 times a day to liquefy gland oils.',
      },
      {
        title: 'Never Squeeze a Stye',
        description: 'Do not squeeze, pop, or puncture the stye, as this can spread the bacterial infection.',
      },
      {
        title: 'Suspend Eyelid Makeup',
        description: 'Avoid wearing eye makeup or contact lenses until the stye has completely healed.',
      },
    ]
  },
  '9': {
    heading: 'Aftercare for Common Eye Diseases',
    content: [
      {
        title: 'Drop Administration Hygiene',
        description: 'Wash hands thoroughly before and after applying medical eye drops to prevent contamination.',
      },
      {
        title: 'Continuous Use for Glaucoma',
        description: 'For glaucoma drops, do not miss doses as pressure control must remain continuous.',
      },
      {
        title: 'Avoid Rubbing',
        description: 'Do not rub eyes, particularly when treating corneal infections or viral pink eye.',
      },
    ]
  },
  '10': {
    heading: 'Caring for your New Spectacles',
    content: [
      {
        title: 'Progressive Lens Adaptation',
        description: 'Look straight for distance, middle for intermediate screens, and lower eyes for reading.',
      },
      {
        title: 'Frame Adjustments',
        description: 'Bring frames back to our clinic for custom temple bending if they slide or feel tight.',
      },
      {
        title: 'Proper Storage',
        description: 'Always store spectacles in a hard-shell case to prevent scratch marks or frame bending.',
      },
    ]
  }
};

const RecoverySection = () => {
  const { id } = useParams();
  const treatmentRecovery = recoveryData[id];

  if (!treatmentRecovery) {
    return null;
  }

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-16 bg-[#f8fafc]"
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
            {treatmentRecovery.heading}
          </h2>
          <div className="w-20 h-1 bg-eyeGold-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl">
            {treatmentRecovery.content.map((item, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-white p-6 rounded-xl shadow-md border border-slate-100"
              >
                <h3 className="text-lg md:text-xl font-extrabold text-eyeTeal-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 font-semibold text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default RecoverySection;
