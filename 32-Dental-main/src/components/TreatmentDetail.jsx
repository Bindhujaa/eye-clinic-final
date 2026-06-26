// components/TreatmentDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const treatmentDetails = [
  {
    id: '0',
    title: 'Cataract Evaluation & Cataract Surgery',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    intro: `Cataracts are one of the most common causes of vision loss, especially as we age. Fortunately, with advanced micro-incision cataract surgery, restoring clear, bright vision is safe, quick, and highly effective.`,
    heading: 'What is Cataract Surgery?',
    content: `Cataract surgery involves the removal of the eye's natural lens when it becomes cloudy, obstructing vision. The cloudy lens is replaced with a premium, state-of-the-art artificial intraocular lens (IOL). Using Advanced Micro-Incision Cataract Surgery (MICS) techniques, the procedure is sutureless, pain-free, and leads to rapid visual recovery.`
  },
  {
    id: '1',
    title: 'Pterygium Treatment',
    image: '/images/pterygium_treatment.png',
    intro: `A pterygium is a fleshy growth that develops on the conjunctiva and can grow onto the cornea, causing irritation, redness, and blurred vision if left untreated.`,
    heading: 'Understanding Pterygium Treatment',
    content: `Pterygium surgery is a procedure to remove this benign, wing-shaped growth. At our clinic, we perform advanced pterygium excision with conjunctival autografting (CAG) using sutureless techniques (fibrin glue) to ensure minimal post-operative discomfort, faster healing, and a significantly lower recurrence rate.`
  },
  {
    id: '2',
    title: 'Digital Eye Strain Treatment',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    intro: `Hours spent looking at computers, smartphones, and tablets can strain our eyes, leading to dry eyes, headaches, fatigue, and blurry vision.`,
    heading: 'Relieve Screen Fatigue & Computer Vision Syndrome',
    content: `Digital Eye Strain (DES) is managed through custom therapeutic protocols, visual hygiene coaching, dry eye therapies, and specialized prescription lenses (anti-blue light/computer glasses) tailored to your screen distance, ensuring long-term visual comfort and efficiency.`
  },
  {
    id: '3',
    title: 'LASIK & SMILE PRO',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    intro: `Say goodbye to the daily hassle of glasses and contact lenses. Laser vision correction offers a life-changing alternative, restoring clear natural vision in a matter of seconds.`,
    heading: 'Advanced Laser Vision Correction',
    content: `LASIK and SMILE PRO are state-of-the-art refractive surgeries that reshape the cornea to correct nearsightedness (myopia), farsightedness (hyperopia), and astigmatism. SMILE PRO is a minimally invasive, flapless, and silent procedure performed in less than 10 seconds per eye, offering maximum comfort and rapid recovery.`
  },
  {
    id: '4',
    title: 'Comprehensive Eye Examination',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    intro: `Many eye conditions, such as glaucoma, macular degeneration, and diabetic retinopathy, can develop silently without early warning signs. Regular eye exams are key to safeguarding your sight.`,
    heading: 'What is a Comprehensive Eye Exam?',
    content: `A comprehensive eye examination is a detailed series of tests performed by our specialist to evaluate not only your vision but also the complete health of your eyes, inside and out. It includes visual acuity checking, refraction, intraocular pressure measurement, and dilated retinal examination.`
  },
  {
    id: '5',
    title: 'Vision Testing & Eye Checkup',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1200&q=80',
    intro: `Whether it is a child struggling to read the school board or an adult noticing difficulties with night driving, an accurate refraction checkup is the first step to visual clarity.`,
    heading: 'Routine Sight Checks & Refraction',
    content: `Our vision checkup involves advanced automated refraction combined with subjective cross-cylinder testing to ensure you get the absolute best, most comfortable glass or contact lens prescription for daily visual ease.`
  },
  {
    id: '6',
    title: 'Diabetic Retinopathy Screening',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&q=80',
    intro: `Diabetes is a leading cause of preventable blindness. Elevated blood sugar damages the delicate blood vessels of the retina, often causing irreversible vision loss if undetected.`,
    heading: 'Protecting Diabetic Sight',
    content: `We provide specialized diabetic retinopathy screening using high-resolution digital fundus photography. This allows early detection of microaneurysms, hemorrhages, and macular edema, allowing for timely intervention (laser or injections) to save your sight.`
  },
  {
    id: '7',
    title: 'Hypertensive Retinopathy Screening',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80',
    intro: `High blood pressure doesn't just affect the heart; it can cause damage to the blood vessels in your retina, leading to vision complications and indicating overall cardiovascular risk.`,
    heading: 'Retinal Vascular Evaluation',
    content: `Hypertensive retinopathy screening checks for vascular narrowing, arteriovenous nicking, hemorrhages, and disc swelling. By monitoring retinal vessels, we can evaluate the systemic impact of your blood pressure on target organs.`
  },
  {
    id: '8',
    title: 'Foreign Body Removal & Lid Suturing',
    image: '/images/foreign_body_removal.png',
    intro: `Ocular emergencies like dust, metal pieces, or glass entering the eye, or cuts on the eyelids, require immediate, sterile specialist care to prevent permanent corneal scarring or infection.`,
    heading: 'Emergency Eye & Eyelid Care',
    content: `Our emergency eye service provides prompt extraction of corneal and conjunctival foreign bodies under slit lamp magnification, and meticulous suturing of eyelid lacerations using fine, cosmetic sutures to preserve lid anatomy and function.`
  },
  {
    id: '11',
    title: 'Stye Treatment',
    image: '/images/stye_treatment.png',
    intro: `A stye is a painful, red bump that forms near the edge of the eyelid, often caused by a blocked gland or localized bacterial infection.`,
    heading: 'Eyelid Inflammation & Stye Care',
    content: `We offer effective medical therapies, warm compress regimens, lid hygiene plans, antibiotic ointments, and in office minor drainage (incision and curettage) for persistent, painful styes or chalazions.`
  },
  {
    id: '9',
    title: 'Diagnosis & Treatment of Common Eye Diseases',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1200&q=80',
    intro: `Conditions like glaucoma, dry eye syndrome, conjunctivitis (pink eye), allergies, and corneal infections require precise, early diagnosis to prevent chronic discomfort and vision damage.`,
    heading: 'Managing Common Eye Disorders',
    content: `We provide professional medical consultations, state-of-the-art diagnostic testing, and customized treatment plans for a wide array of ophthalmic conditions, ensuring your eyes remain healthy and comfortable.`
  },
  {
    id: '10',
    title: 'Spectacle Frames & Prescription Lenses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1200&q=80',
    intro: `Corrective lenses are not just for vision correction; they are a key part of your lifestyle, comfort, and personal style.`,
    heading: 'Premium Optical Prescription Services',
    content: `Our optical dispensary features a curated selection of durable, lightweight frames paired with top-tier prescription lenses. Whether you need progressive lenses, bifocals, anti-glare coatings, or blue-light filters, we ensure perfect optical alignment and fit.`
  }
];

const TreatmentDetail = () => {
  const { id } = useParams();
  const treatment = treatmentDetails.find(item => item.id === id);

  if (!treatment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center py-20 text-red-600 text-2xl font-bold">
          Treatment not found 😔
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="font-sans bg-white"
    >
      {/* Hero Section */}
      <div className="relative h-80 md:h-96 overflow-hidden bg-gray-900">
        <motion.img
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1 }}
          src={treatment.image}
          alt={treatment.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/60 to-gray-900/90 flex items-end justify-center pb-12 md:pb-20 px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide uppercase">
              {treatment.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Intro & Content */}
      <div className="max-w-4xl mx-auto py-16 px-4 md:px-6">
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-slate-700 leading-relaxed text-center mb-12 font-medium italic border-l-4 border-eyeGold-400 pl-4"
        >
          {treatment.intro}
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            {treatment.heading}
          </h2>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed font-semibold">
            {treatment.content}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TreatmentDetail;
