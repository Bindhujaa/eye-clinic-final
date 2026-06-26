import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const stepsData = {
  '0': {
    heading: 'The Cataract Surgery Procedure',
    steps: [
      {
        id: 1,
        title: 'Comprehensive Evaluation',
        description: 'Dilated exams and biometry scan to select the optimal premium lens power.',
        image: '/images/eye_gallery_3.png',
      },
      {
        id: 2,
        title: 'Numbing Eye Drops',
        description: 'Anesthetic drops are applied, ensuring the procedure is completely pain-free.',
        image: '/images/eye_drops_admin.png',
      },
      {
        id: 3,
        title: 'MICS Incision',
        description: 'A tiny 2.2mm self-healing incision is created at the border of the cornea.',
        image: '/images/pterygium_treatment.png',
      },
      {
        id: 4,
        title: 'Ultrasound Phacoemulsification',
        description: 'Ultrasound waves break the cloudy lens, which is gently vacuumed out.',
        image: '/images/eye_gallery_6.png',
      },
      {
        id: 5,
        title: 'IOL Implantation',
        description: 'A premium foldable intraocular lens is inserted and set in the lens capsule.',
        image: '/images/pterygium_treatment.png',
      },
      {
        id: 6,
        title: 'Protective Eye Shield',
        description: 'A clear shield is placed to protect the eye during the first 24 hours of healing.',
        image: '/images/eye_gallery_7.png',
      },
    ],
  },
  '1': {
    heading: 'The Pterygium Surgery Procedure',
    steps: [
      {
        id: 1,
        title: 'Anesthesia',
        description: 'Local numbing drops are applied to keep the eye comfortable during surgery.',
        image: '/images/eye_drops_admin.png',
      },
      {
        id: 2,
        title: 'Pterygium Excision',
        description: 'The fleshy wing-shaped tissue is carefully peeled off the cornea and sclera.',
        image: '/images/pterygium_treatment.png',
      },
      {
        id: 3,
        title: 'Conjunctival Autograft',
        description: 'A healthy piece of conjunctiva tissue is harvested from under the upper lid.',
        image: '/images/eye_gallery_6.png',
      },
      {
        id: 4,
        title: 'Graft Attachment (Glue)',
        description: 'Fibrin bio-adhesive glue is used to secure the graft without uncomfortable sutures.',
        image: '/images/pterygium_treatment.png',
      },
    ],
  },
  '2': {
    heading: 'Digital Eye Strain Management Plan',
    steps: [
      {
        id: 1,
        title: 'Visual Hygiene Audit',
        description: 'Assess screen setup, working distance, lighting, and viewing posture.',
        image: '/images/eye_gallery_7.png',
      },
      {
        id: 2,
        title: 'Refraction & Accommodation Test',
        description: 'Verify eye focusing flexibility and fine-tune near vision requirements.',
        image: '/images/eye_gallery_3.png',
      },
      {
        id: 3,
        title: 'Tear Film Evaluation',
        description: 'Check for signs of dry eye and evaluate the tear film stability.',
        image: '/images/eye_gallery_2.png',
      },
      {
        id: 4,
        title: 'Ergonomic Prescription',
        description: 'Provide computer blue-cut glasses, custom lubricants, and visual exercises.',
        image: '/images/spectacle_fitting.png',
      },
    ],
  },
  '3': {
    heading: 'The LASIK & SMILE PRO Procedure',
    steps: [
      {
        id: 1,
        title: 'Corneal Topography Map',
        description: 'High-definition laser scanning maps the unique shape of your cornea.',
        image: '/images/eye_gallery_4.png',
      },
      {
        id: 2,
        title: 'Laser Sculpting',
        description: 'SMILE PRO creates a tiny lenticule within the cornea in less than 10 seconds.',
        image: '/images/eye_gallery_6.png',
      },
      {
        id: 3,
        title: 'Lenticule Extraction',
        description: 'The surgeon extracts the lenticule through a sub-2mm microscopic incision.',
        image: '/images/pterygium_treatment.png',
      },
      {
        id: 4,
        title: 'Post-Laser Checkup',
        description: 'Vision clarity is checked. The microscopic entry self-heals without stitches.',
        image: '/images/eye_gallery_7.png',
      },
    ],
  },
  '4': {
    heading: 'Comprehensive Eye Examination Steps',
    steps: [
      {
        id: 1,
        title: 'Sight Power & Auto-Refraction',
        description: 'Automated computer check of your general lens power needs.',
        image: '/images/eye_gallery_3.png',
      },
      {
        id: 2,
        title: 'Slit Lamp Bio-Microscopy',
        description: 'Microscopic inspection of cornea, iris, pupil, and lens structure.',
        image: '/images/eye_gallery_2.png',
      },
      {
        id: 3,
        title: 'Tonometry (Pressure Check)',
        description: 'Check the fluid pressure inside the eyes to scan for glaucoma risks.',
        image: '/images/eye_gallery_8.png',
      },
      {
        id: 4,
        title: 'Dilated Retinal Inspection',
        description: 'Pupil-dilating drops allow the specialist to inspect the retina and optic nerve.',
        image: '/images/eye_drops_admin.png',
      },
    ],
  },
  '5': {
    heading: 'Refraction & Sight Checkup Steps',
    steps: [
      {
        id: 1,
        title: 'Automated Refraction Check',
        description: 'Autorefractometer captures visual focal errors automatically in seconds.',
        image: '/images/eye_gallery_3.png',
      },
      {
        id: 2,
        title: 'Subjective Lens Testing',
        description: 'Fine-tuning lens choices on standard reading charts to achieve sharp clarity.',
        image: '/images/eye_gallery_3.png',
      },
      {
        id: 3,
        title: 'Presbyopia Assessment',
        description: 'Checking close-up reading chart sight, typically for patients over 40.',
        image: '/images/eye_gallery_7.png',
      },
      {
        id: 4,
        title: 'Spectacle Prescription',
        description: 'A detailed vision prescription is formulated for frames or contact lenses.',
        image: '/images/doctor_reports.png',
      },
    ],
  },
  '6': {
    heading: 'Diabetic Retinopathy Screening Path',
    steps: [
      {
        id: 1,
        title: 'Pupil Dilating Drops',
        description: 'Dilating eye drops widen pupils to provide a panoramic view of the retina.',
        image: '/images/eye_drops_admin.png',
      },
      {
        id: 2,
        title: 'Fundus Photography',
        description: 'Special digital cameras capture high-definition color images of the retina.',
        image: '/images/eye_gallery_4.png',
      },
      {
        id: 3,
        title: 'Vascular Analysis',
        description: 'The specialist reviews images to detect micro-leaks, microaneurysms, and swellings.',
        image: '/images/doctor_reports.png',
      },
      {
        id: 4,
        title: 'Grading & Medical Coordination',
        description: 'Retinopathy is graded, and records are synced with your endocrinologist.',
        image: '/images/eye_gallery_7.png',
      },
    ],
  },
  '7': {
    heading: 'Hypertensive Retinopathy Screening Path',
    steps: [
      {
        id: 1,
        title: 'Dilation',
        description: 'Widening drops are administered, preparing the retina for detail checks.',
        image: '/images/eye_drops_admin.png',
      },
      {
        id: 2,
        title: 'Ophthalmic Biomicroscopy',
        description: 'Meticulous check of retinal arteriole-to-venule caliber ratio.',
        image: '/images/eye_gallery_2.png',
      },
      {
        id: 3,
        title: 'Digital Retina Mapping',
        description: ' Retinal blood vessel loops are photographed to monitor changes.',
        image: '/images/eye_gallery_4.png',
      },
      {
        id: 4,
        title: 'Cardiovascular Risk Report',
        description: 'Vascular grading is compiled for your cardiovascular physician.',
        image: '/images/doctor_reports.png',
      },
    ],
  },
  '8': {
    heading: 'Emergency Foreign Body & Lid Repair Path',
    steps: [
      {
        id: 1,
        title: 'Slit Lamp Localization',
        description: 'Under magnification, the doctor locates the object lodged in the cornea.',
        image: '/images/eye_gallery_2.png',
      },
      {
        id: 2,
        title: 'Numbing Eye Drops',
        description: 'Rapid-acting anesthetic drops remove eye sensation in seconds.',
        image: '/images/eye_drops_admin.png',
      },
      {
        id: 3,
        title: 'Foreign Body Extraction',
        description: 'Special sterile tools gently lift out the foreign particle and rust rings.',
        image: '/images/foreign_body_removal.png',
      },
      {
        id: 4,
        title: 'Eyelid Cosmetic Suturing',
        description: 'Eyelid cuts are sutured with fine thread under high magnification.',
        image: '/images/pterygium_treatment.png',
      },
    ],
  },
  '11': {
    heading: 'The Stye & Chalazion Treatment Steps',
    steps: [
      {
        id: 1,
        title: 'Clinical Evaluation',
        description: 'The doctor checks the eyelids under a slit lamp to diagnose the inflammation.',
        image: '/images/eye_gallery_2.png',
      },
      {
        id: 2,
        title: 'Warm Compress Guide',
        description: 'Demonstrating correct lid heat pack schedules to liquefy gland oils.',
        image: '/images/stye_treatment.png',
      },
      {
        id: 3,
        title: 'Medical Application',
        description: 'Prescription of antibacterial eye drops and topical steroid creams.',
        image: '/images/eye_drops_admin.png',
      },
      {
        id: 4,
        title: 'Incision & Curettage (I&C)',
        description: 'For persistent nodules, minor inside-the-lid drainage is done under local numbing.',
        image: '/images/pterygium_treatment.png',
      },
    ],
  },
  '9': {
    heading: 'Diagnosis of Common Eye Diseases',
    steps: [
      {
        id: 1,
        title: 'Detailed Symptom Review',
        description: 'Evaluate visual issues like floaters, flashes, discharge, or dryness.',
        image: '/images/eye_gallery_7.png',
      },
      {
        id: 2,
        title: 'Microscopic Check',
        description: 'Check lid margins, cornea, conjunctiva, and tear layer under high zoom.',
        image: '/images/eye_gallery_2.png',
      },
      {
        id: 3,
        title: 'Intraocular Diagnostics',
        description: 'Measure intraocular pressure and inspect the optic nerve and retinal fields.',
        image: '/images/eye_gallery_4.png',
      },
      {
        id: 4,
        title: 'Medical Therapy Management',
        description: 'Recommend customized eye drop regimens, dry eye masks, or lifestyle adjustments.',
        image: '/images/eye_drops_admin.png',
      },
    ],
  },
  '10': {
    heading: 'Spectacle Fitting & Alignment Path',
    steps: [
      {
        id: 1,
        title: 'Accurate Refraction Verify',
        description: 'Confirm visual distance and reading power before ordering.',
        image: '/images/eye_gallery_3.png',
      },
      {
        id: 2,
        title: 'Frame Choice Advisory',
        description: 'Selection of lightweight frames suitable for your face structure.',
        image: '/images/eye_gallery_5.png',
      },
      {
        id: 3,
        title: 'PD & Fitting Measurements',
        description: 'Pupillary distance check is taken to align the lens center with your pupils.',
        image: '/images/spectacle_fitting.png',
      },
      {
        id: 4,
        title: 'Lens Coating Confirmation',
        description: 'Choose options like blue-light filters, anti-glare, and transition features.',
        image: '/images/doctor_reports.png',
      },
    ],
  }
};

const Steps = () => {
  const { id } = useParams();
  const treatmentSteps = stepsData[id];

  if (!treatmentSteps) {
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
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            {treatmentSteps.heading}
          </h2>
          <div className="w-20 h-1 bg-eyeGold-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-4 border-eyeTeal-900/30 ml-4 md:ml-12 space-y-12">
          {treatmentSteps.steps.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Stepper Dot */}
              <div className="absolute -left-3.5 top-1 bg-eyeTeal-900 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold ring-4 ring-white border border-eyeGold-300">
                {step.id}
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 flex flex-col md:flex-row gap-6 items-center">
                <div className="flex-grow space-y-2">
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-800">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 font-semibold text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {step.image && (
                  <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-slate-900">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Steps;
