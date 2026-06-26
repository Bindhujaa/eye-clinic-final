import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

const faqData = {
  '0': {
    faqs: [
      {
        question: 'Is cataract surgery painful?',
        answer: 'No, numbing eye drops are administered before surgery, ensuring you do not feel any pain. You might feel a slight sensation of pressure, but no pain.'
      },
      {
        question: 'How long does the procedure take?',
        answer: 'The surgery is very quick, typically taking only 15 to 20 minutes to complete under clinical conditions.'
      },
      {
        question: 'When can I expect clear vision after surgery?',
        answer: 'Most patients notice a significant improvement in vision within 24 to 48 hours, though complete healing may take 4 to 6 weeks.'
      }
    ]
  },
  '1': {
    faqs: [
      {
        question: 'What is a pterygium?',
        answer: 'A pterygium is a benign, wing-shaped growth of fleshy tissue on the conjunctiva that can extend onto the cornea and blur vision.'
      },
      {
        question: 'Will the pterygium grow back after surgery?',
        answer: 'By using the conjunctival autograft (CAG) technique along with fibrin glue, the recurrence rate is reduced to less than 5% compared to older methods.'
      },
      {
        question: 'When can I return to normal work?',
        answer: 'Most patients can resume desk work in 3 to 5 days, though outdoor work in dusty environments should be avoided for 2 weeks.'
      }
    ]
  },
  '2': {
    faqs: [
      {
        question: 'What are the main causes of digital eye strain?',
        answer: 'Digital eye strain is caused by reduced blinking while looking at screens, glare, incorrect reading distance, and blue light exposure.'
      },
      {
        question: 'Can computer glasses permanently solve the issue?',
        answer: 'Yes, customized computer lenses with blue-filter coatings and anti-reflective layers significantly reduce accommodation strain and eye fatigue.'
      },
      {
        question: 'What is the 20-20-20 rule?',
        answer: 'Every 20 minutes of screen time, look at an object 20 feet away for at least 20 seconds to relax your eye muscles.'
      }
    ]
  },
  '3': {
    faqs: [
      {
        question: 'What is the difference between LASIK and SMILE PRO?',
        answer: 'LASIK creates a corneal flap, while SMILE PRO is a flapless, minimally invasive procedure using a sub-2mm incision, allowing for rapid recovery and less dry eyes.'
      },
      {
        question: 'Are the results of SMILE PRO permanent?',
        answer: 'Yes, laser vision correction permanently reshapes the cornea to correct refractive errors. However, age-related vision changes (like reading glass needs) can still occur after 40.'
      },
      {
        question: 'Is there a risk of dry eyes after laser surgery?',
        answer: 'Minimal. Because SMILE PRO is flapless and spares corneal nerves, post-op dry eye symptoms are significantly less than traditional LASIK.'
      }
    ]
  },
  '4': {
    faqs: [
      {
        question: 'How often should I get a comprehensive eye exam?',
        answer: 'Healthy adults should get an exam every 1 to 2 years. Seniors and individuals with diabetes or hypertension should have their eyes checked annually.'
      },
      {
        question: 'Why do pupils need to be dilated during the exam?',
        answer: 'Dilation widens the pupil, allowing the doctor to clearly see the retina, optic nerve, and blood vessels to rule out glaucoma and retinal tears.'
      },
      {
        question: 'How long do dilating drops take to wear off?',
        answer: 'Dilation blurriness and light sensitivity typically last 3 to 4 hours. We recommend bringing sunglasses and arranging transport home.'
      }
    ]
  },
  '5': {
    faqs: [
      {
        question: 'How is vision testing different from a medical eye exam?',
        answer: 'Vision testing focusing on measuring visual acuity and prescribing glasses. A medical eye exam check for eye diseases like glaucoma or cataracts.'
      },
      {
        question: 'How long does it take to adapt to new glasses?',
        answer: 'It usually takes 3 to 7 days for the eyes and brain to adapt to a new prescription. If discomfort persists, visit us for a re-check.'
      },
      {
        question: 'Why are my child’s eyes screened yearly?',
        answer: 'Children’s eyes change rapidly during growth. Early vision correction prevents amblyopia (lazy eye) and assists in school performance.'
      }
    ]
  },
  '6': {
    faqs: [
      {
        question: 'Why do diabetics need retina screening?',
        answer: 'High blood sugar damages retinal capillaries, causing leaks. Diabetic retinopathy often develops silently without causing visual symptoms until damage is severe.'
      },
      {
        question: 'Can diabetic retinopathy be reversed?',
        answer: 'Early retinal changes can stabilize with tight blood sugar control. Advanced leaks may require laser therapy or intraocular injections to prevent vision loss.'
      },
      {
        question: 'How is the screening performed?',
        answer: 'After dilating the pupils, digital fundus photography captures detailed retina images for review and comparison.'
      }
    ]
  },
  '7': {
    faqs: [
      {
        question: 'How does high blood pressure affect the eyes?',
        answer: 'Hypertension causes retinal arterioles to narrow, leak, or block, which can cause hypertensive retinopathy and increase cardiovascular stroke risks.'
      },
      {
        question: 'Will blood pressure control reverse retinal changes?',
        answer: 'Early vascular changes like narrowing are reversible with good blood pressure management. Chronic severe damage may cause permanent changes.'
      },
      {
        question: 'Is the test painful?',
        answer: 'No, the test is non-contact and completely pain-free, utilizing dilating drops and digital camera systems.'
      }
    ]
  },
  '8': {
    faqs: [
      {
        question: 'What should I do if a particle enters my eye?',
        answer: 'Do not rub the eye. Flush with clean water and seek immediate specialist care to prevent corneal abrasions and rust scars.'
      },
      {
        question: 'Is eyelid suturing performed in office?',
        answer: 'Yes, minor eyelid repairs and laceration suturing are performed safely in our sterile procedure room under local anesthesia.'
      },
      {
        question: 'How long do eyelid stitches remain?',
        answer: 'Fine cosmetic eyelid sutures are typically removed in 5 to 7 days to minimize scarring.'
      }
    ]
  },
  '11': {
    faqs: [
      {
        question: 'Can I squeeze a stye to drain it?',
        answer: 'No. Squeezing or popping a stye spreads the bacterial infection to adjacent glands and can cause severe orbital cellulitis.'
      },
      {
        question: 'How does warm compress therapy work?',
        answer: 'Applying heat liquefies hardened oils inside the blocked meibomian gland, encouraging natural drainage and relieving inflammation.'
      },
      {
        question: 'When is minor drainage (I&C) necessary?',
        answer: 'If a stye does not resolve with antibiotics and turns into a firm nodule (chalazion) after 2-3 weeks, a minor, painless drainage is performed.'
      }
    ]
  },
  '9': {
    faqs: [
      {
        question: 'What is glaucoma and why is it called the silent thief of sight?',
        answer: 'Glaucoma is optic nerve damage caused by high eye pressure. It has no early symptoms and destroys peripheral vision slowly without pain.'
      },
      {
        question: 'Is dry eye syndrome curable?',
        answer: 'Dry eye is a chronic condition, but it is highly manageable with customized lubricants, warm masks, and anti-inflammatory eye drops.'
      },
      {
        question: 'Is pink eye contagious?',
        answer: 'Yes, viral and bacterial conjunctivitis (pink eye) are highly contagious. Frequent handwashing and avoiding touching your face are essential.'
      }
    ]
  },
  '10': {
    faqs: [
      {
        question: 'What are progressive lenses?',
        answer: 'Progressive lenses have three prescription zones (distance, intermediate, near) blended seamlessly without any distracting lines.'
      },
      {
        question: 'How should I clean my glasses?',
        answer: 'Rinse with water or lens spray and wipe gently with a clean microfiber cloth. Avoid dry tissues or shirts, which can scratch the coatings.'
      },
      {
        question: 'What are blue-light filters useful for?',
        answer: 'They reduce the glare from digital devices, reduce screen eye fatigue, and improve sleep cycles for frequent computer users.'
      }
    ]
  }
};

const FaqAccordion = () => {
  const { id } = useParams();
  const treatmentFaqs = faqData[id];
  const [openIndex, setOpenIndex] = useState(null);

  if (!treatmentFaqs) {
    return null;
  }

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 bg-eyeGold-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-4">
          {treatmentFaqs.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-5 text-left bg-slate-50 hover:bg-slate-100 transition-colors duration-200"
                >
                  <span className="font-extrabold text-slate-800 text-base md:text-lg">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <MinusIcon className="w-5 h-5 text-eyeTeal-900 flex-shrink-0 ml-4" />
                  ) : (
                    <PlusIcon className="w-5 h-5 text-eyeTeal-900 flex-shrink-0 ml-4" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: "auto" },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-5 bg-white border-t border-slate-100 text-slate-600 font-semibold text-sm leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;
