import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane, FaUser, FaMagic, FaSync, FaClock, FaMapMarkerAlt, FaPhoneAlt, FaCalendarAlt } from 'react-icons/fa';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello! I am your AI Eye Care Assistant. How can I help you safeguard your vision today? You can ask me questions, or launch our interactive symptom diagnostic checkup.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Diagnostic Flow State
  const [diagnosticStep, setDiagnosticStep] = useState(0); // 0 = idle, 1 = main symptom, 2 = duration, 3 = screen time
  const [answers, setAnswers] = useState({ symptom: '', duration: '', screenTime: '' });

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const aiReply = generateAIReply(textToSend);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: aiReply.text,
          type: aiReply.type || 'text',
          options: aiReply.options || null,
          report: aiReply.report || null,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1000);
  };

  const startDiagnostic = () => {
    setDiagnosticStep(1);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'ai',
        text: "Let's check your eye symptoms. Please select the primary issue you are experiencing:",
        options: [
          'Blurry or Cloudy Vision 🌫️',
          'Dry, Fatigued, or Itchy Eyes 💻',
          'Redness, Mild Pain, or Discharge 🔴',
          'Halos or Glare around lights at night 🌟',
          'Other General Discomfort 👁️',
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleDiagnosticSelection = (option) => {
    // Log user answer
    const newMsg = {
      id: Date.now(),
      sender: 'user',
      text: option,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      
      if (diagnosticStep === 1) {
        setAnswers((prev) => ({ ...prev, symptom: option }));
        setDiagnosticStep(2);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'ai',
            text: 'How long have you been experiencing this issue?',
            options: ['Just a few days 📅', 'Between 1 to 3 weeks ⏳', 'More than a month 🗓️'],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else if (diagnosticStep === 2) {
        setAnswers((prev) => ({ ...prev, duration: option }));
        setDiagnosticStep(3);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'ai',
            text: 'Do you spend more than 4 hours a day looking at digital screens (computer, mobile, tablets)?',
            options: ['Yes, heavily 🖥️', 'No, average screen time 🌲'],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else if (diagnosticStep === 3) {
        const finalAnswers = { ...answers, screenTime: option };
        setAnswers(finalAnswers);
        setDiagnosticStep(0); // completed
        
        // Generate diagnostic report card
        const report = generateReport(finalAnswers);
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'ai',
            text: "Here is your AI symptom analysis based on your selections:",
            type: 'report',
            report: report,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    }, 800);
  };

  const generateReport = (ans) => {
    const isHeavyScreen = ans.screenTime.includes('Yes');
    const isLongDuration = ans.duration.includes('month');
    const symptomText = ans.symptom.toLowerCase();

    let title = 'General Ocular Review';
    let potential = 'Minor ocular fatigue or transient refractive strain.';
    let recommendations = [
      'Take regular visual breaks (close eyes for 20 seconds).',
      'Ensure proper lighting and ergonomic setup.',
      'Schedule a routine examination with our specialist.',
    ];
    let urgency = 'Routine Recommendation';

    if (symptomText.includes('dry') || symptomText.includes('fatigued')) {
      title = 'Digital Eye Strain & Dry Eye Evaluation';
      potential = 'Digital Eye Strain (Computer Vision Syndrome) exacerbated by prolonged display exposure.';
      recommendations = [
        'Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for at least 20 seconds.',
        'Use preservative-free artificial tears to keep eye surface hydrated.',
        'Ensure screen is at arm\'s length and slightly below eye level.',
        'Consider customized computer glasses with anti-blue light coating.',
      ];
      urgency = isHeavyScreen ? 'Highly Recommended Consultation' : 'General Care Plan';
    } else if (symptomText.includes('blurry') || symptomText.includes('cloudy')) {
      if (isLongDuration) {
        title = 'Refractive / Cataract Evaluation';
        potential = 'Possible early cataract development or progression of refractive errors (myopia/presbyopia).';
        recommendations = [
          'Arrange a comprehensive visual acuity and slit-lamp eye checkup.',
          'Avoid self-adjusting glass prescription without official testing.',
          'Dr. Anitha specializes in sutureless Micro-Incision Cataract Surgery (MICS) for quick recovery.',
        ];
        urgency = 'Priority Consultation recommended';
      } else {
        title = 'Refractive Error Checkup';
        potential = 'Acute change in refractive status or temporary eye fatigue.';
        recommendations = [
          'Undergo computerized refraction checking at our clinic.',
          'Ensure your spectacle prescription is up to date.',
        ];
        urgency = 'Schedule checkup in coming weeks';
      }
    } else if (symptomText.includes('redness') || symptomText.includes('pain')) {
      title = 'Conjunctival / Lid Inflammation Review';
      potential = 'Possible mild allergic conjunctivitis, stye development, or contact lens irritation.';
      recommendations = [
        'Do NOT rub your eyes; rubbing can worsen inflammation or transfer infections.',
        'Apply clean warm compresses for 5-10 minutes if a stye is suspected.',
        'Discontinue contact lens use immediately until evaluated.',
        'If pain is severe or vision drops, visit the emergency eye service immediately.',
      ];
      urgency = 'Prompt Examination Suggested';
    } else if (symptomText.includes('halos') || symptomText.includes('glare')) {
      title = 'Corneal / Lens Light Scattering Review';
      potential = 'Corneal aberration, refractive scatter, or lens cloudiness (common in cataracts).';
      recommendations = [
        'Schedule a thorough retinal and lens screening under dilation.',
        'Avoid driving at night if glares cause significant visual discomfort.',
        'Evaluate suitability for advanced surgical lenses or lens polishing.',
      ];
      urgency = 'Ophthalmic Review Advised';
    }

    return { title, potential, recommendations, urgency };
  };

  const generateAIReply = (input) => {
    const text = input.toLowerCase();

    if (text.includes('symptom') || text.includes('check') || text.includes('diagnose') || text.includes('diagnostic')) {
      // Direct call to symptom flow
      setTimeout(() => startDiagnostic(), 100);
      return { text: "Launching the Symptom Check system..." };
    }

    let reply = { text: "" };

    // Hours / Timing
    if (text.includes('timing') || text.includes('hours') || text.includes('open') || text.includes('schedule') || text.includes('time')) {
      reply.text = "Dr. Anitha's Eye Clinic is open daily from 9:30 AM to 9:30 PM. We are dedicated to providing clear vision and compassionate care during these hours.";
    }
    // Location / Address
    else if (text.includes('location') || text.includes('address') || text.includes('where') || text.includes('map') || text.includes('place')) {
      reply.text = "Our clinic is located: Opposite to State Bank of India, Attur, Salem. You can use the map marker button on our site header to get GPS directions on Google Maps.";
    }
    // Doctor details
    else if (text.includes('doctor') || text.includes('anitha') || text.includes('surgeon') || text.includes('specialist')) {
      reply.text = "Dr. Anitha (MBBS, DO, MS) is a senior Government Eye Specialist and ophthalmic surgeon with over 18 years of clinical and surgical experience, specializing in micro-incision cataract surgeries, refractive laser treatments, and retinal screenings.";
    }
    // Cataract
    else if (text.includes('cataract') || text.includes('mics') || text.includes('cloudy lens')) {
      reply.text = "For cataracts, we perform Advanced Micro-Incision Cataract Surgery (MICS) with premium foldable lens implantation. This modern procedure is sutureless, virtually pain-free, and ensures very fast visual recovery. You can read more details in our services menu.";
    }
    // LASIK / SMILE PRO
    else if (text.includes('lasik') || text.includes('smile') || text.includes('laser') || text.includes('glasses removal')) {
      reply.text = "We offer premium laser vision corrections like LASIK and SMILE PRO to remove dependencies on spectacles or contacts. SMILE PRO is our most advanced flapless option, completed in under 10 seconds per eye with quick recovery times.";
    }
    // Phone
    else if (text.includes('phone') || text.includes('contact') || text.includes('call') || text.includes('number')) {
      reply.text = "You can call us directly at 86084 63206 to inquire about services or schedule your visit. We look forward to assisting you!";
    }
    // Diabetic Retinopathy
    else if (text.includes('diabetic') || text.includes('retinopathy') || text.includes('diabetes')) {
      reply.text = "We provide specialized fundus screening using high-resolution digital fundus photography. This allows early detection of diabetic blood vessel changes in the retina and prevents vision loss.";
    }
    // Stye
    else if (text.includes('stye') || text.includes('chalazion') || text.includes('eyelid bump')) {
      reply.text = "For eyelid styes and chalazions, we provide advanced medical management, custom warm compression protocols, hygiene coaching, and minor, sterile in-office drainage (incision & curettage) if required.";
    }
    // Dry eye / screen strain
    else if (text.includes('strain') || text.includes('computer') || text.includes('fatigue') || text.includes('dry') || text.includes('screen')) {
      reply.text = "Digital Eye Strain is managed through customizable screen-hygiene rules, artificial tear therapies, and dedicated blue-light blocking spectacles tailored to your computer setup.";
    }
    // default greetings / fallback
    else {
      reply.text = "I can answer specific details about our eye checkups, clinic timings (9:30 AM - 9:30 PM), location in Attur Salem, doctor credentials, surgeries (Cataract, LASIK, SMILE PRO), or guide you through a symptom check. Feel free to use the quick buttons below!";
      reply.options = [
        "Eye Symptom Checker 👁️",
        "Cataract Surgery Info 🔍",
        "LASIK & SMILE PRO ✨",
        "Digital Eye Strain Help 💻",
        "Clinic Location & Hours 📍",
        "Book Appointment 📅"
      ];
    }

    return reply;
  };

  const handleQuickOption = (option) => {
    if (option.includes('Symptom')) {
      startDiagnostic();
    } else if (option.includes('Cataract')) {
      handleSend("Tell me about Cataract Surgery");
    } else if (option.includes('LASIK')) {
      handleSend("Tell me about LASIK and SMILE PRO");
    } else if (option.includes('Digital')) {
      handleSend("How to treat Digital Eye Strain?");
    } else if (option.includes('Location')) {
      handleSend("What is the clinic location and hours?");
    } else if (option.includes('Appointment')) {
      handleSend("How do I contact you to book an appointment?");
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-eyeTeal-900 to-eyeTeal-800 text-white shadow-2xl hover:scale-105 transition-transform duration-300 border border-eyeGold-400/30 group focus:outline-none"
          whileHover={{ y: -3 }}
        >
          {/* Active status pulse */}
          <span className="absolute top-0 right-0 block h-3.5 w-3.5 rounded-full ring-2 ring-white bg-green-500 animate-pulse"></span>
          
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <FaTimes className="text-xl" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1"
              >
                <FaRobot className="text-xl text-eyeGold-300 group-hover:animate-bounce" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-24 right-6 w-[92vw] sm:w-[420px] h-[520px] max-h-[75vh] bg-eyeTeal-950/95 border border-eyeGold-400/30 rounded-2xl shadow-2xl flex flex-col z-50 backdrop-blur-md overflow-hidden text-white font-sans"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-eyeTeal-900 to-eyeTeal-950 px-5 py-4 border-b border-eyeGold-400/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative p-2 bg-eyeTeal-850 rounded-full border border-eyeGold-400/30">
                  <FaRobot className="text-eyeGold-300 text-lg" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-eyeTeal-950 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide text-white flex items-center gap-1.5">
                    Eye Care AI Assistant <FaMagic className="text-eyeGold-300 text-xs" />
                  </h4>
                  <p className="text-[10px] text-gray-300 font-semibold uppercase tracking-wider">Online Symptom Checker</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white transition-colors">
                <FaTimes />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-eyeTeal-900 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-start gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs border ${
                      msg.sender === 'user' 
                        ? 'bg-eyeGold-500 border-eyeGold-400 text-white' 
                        : 'bg-eyeTeal-900 border-eyeGold-400/30 text-eyeGold-300'
                    }`}>
                      {msg.sender === 'user' ? <FaUser /> : <FaRobot />}
                    </div>

                    {/* Chat Bubble */}
                    <div className="space-y-2">
                      <div className={`p-3.5 rounded-2xl text-xs font-medium leading-relaxed shadow-sm border ${
                        msg.sender === 'user'
                          ? 'bg-eyeGold-500/20 text-white border-eyeGold-400/40 rounded-tr-none'
                          : 'bg-eyeTeal-900/60 text-gray-100 border-eyeGold-400/20 rounded-tl-none'
                      }`}>
                        
                        {/* If normal text content */}
                        {msg.type !== 'report' && <p>{msg.text}</p>}

                        {/* If Report Diagnostic Card */}
                        {msg.type === 'report' && msg.report && (
                          <div className="space-y-3 mt-1">
                            <div className="border-b border-eyeGold-400/30 pb-2">
                              <h5 className="font-extrabold text-eyeGold-300 text-sm tracking-wide">{msg.report.title}</h5>
                              <p className="text-[10px] uppercase font-bold tracking-wider mt-0.5 text-red-300 bg-red-950/40 px-1.5 py-0.5 rounded inline-block">
                                {msg.report.urgency}
                              </p>
                            </div>
                            <div>
                              <p className="font-bold text-gray-300 text-[11px]">Primary Analysis:</p>
                              <p className="text-gray-200 mt-0.5">{msg.report.potential}</p>
                            </div>
                            <div>
                              <p className="font-bold text-gray-300 text-[11px] mb-1">AI Care Guidelines:</p>
                              <ul className="list-disc pl-4 space-y-1 text-gray-300">
                                {msg.report.recommendations.map((rec, i) => (
                                  <li key={i}>{rec}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="pt-2 border-t border-eyeGold-400/10 flex flex-col gap-2">
                              <p className="text-[10px] text-gray-300 italic">
                                *AI assistance is for education only. Visit clinic for medical verification.
                              </p>
                              <button
                                onClick={() => {
                                  setIsOpen(false);
                                  // Scroll or trigger booking
                                  document.getElementById('treatment')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="w-full bg-eyeGold-500 hover:bg-eyeGold-650 text-white font-bold py-2 rounded-xl text-center text-xs transition duration-200 flex items-center justify-center gap-1.5"
                              >
                                <FaCalendarAlt /> Contact Clinic to Book
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Render choice options (if any) */}
                      {msg.options && (
                        <div className="flex flex-col gap-1.5 mt-2">
                          {msg.options.map((opt, i) => (
                            <motion.button
                              key={i}
                              whileHover={{ scale: 1.02, x: 3 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => {
                                if (diagnosticStep > 0) {
                                  handleDiagnosticSelection(opt);
                                } else {
                                  handleQuickOption(opt);
                                }
                              }}
                              className="text-left px-3 py-2 bg-eyeTeal-900 border border-eyeGold-400/20 rounded-xl hover:bg-eyeGold-500/30 hover:border-eyeGold-400/50 text-[11px] transition-colors text-white font-semibold flex items-center justify-between"
                            >
                              <span>{opt}</span>
                              <span className="text-eyeGold-300 font-extrabold">→</span>
                            </motion.button>
                          ))}
                        </div>
                      )}

                      <span className="block text-[8px] text-gray-400 text-right mt-1 px-1 font-semibold">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full bg-eyeTeal-900 border border-eyeGold-400/30 flex items-center justify-center text-eyeGold-300">
                      <FaRobot />
                    </div>
                    <div className="bg-eyeTeal-900/60 border border-eyeGold-400/20 px-4 py-3 rounded-2xl rounded-tl-none">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-eyeGold-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-eyeGold-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-eyeGold-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Actions List (Static footer shortcuts when not in symptom check) */}
            {diagnosticStep === 0 && (
              <div className="px-4 py-2 border-t border-eyeGold-400/10 bg-eyeTeal-950 flex gap-2 overflow-x-auto scrollbar-none py-1.5 whitespace-nowrap">
                <button
                  onClick={startDiagnostic}
                  className="px-3 py-1 bg-eyeGold-500/10 hover:bg-eyeGold-500/25 border border-eyeGold-400/30 rounded-full text-[10px] font-bold text-eyeGold-300 flex items-center gap-1 transition-colors"
                >
                  <FaMagic className="animate-spin text-[8px]" /> Symptom Check
                </button>
                <button
                  onClick={() => handleSend("Clinic Address")}
                  className="px-3 py-1 bg-eyeTeal-900 hover:bg-eyeTeal-850 border border-eyeGold-400/15 rounded-full text-[10px] font-bold text-gray-200 flex items-center gap-1 transition-colors"
                >
                  <FaMapMarkerAlt /> Salem Clinic Address
                </button>
                <button
                  onClick={() => handleSend("Clinic hours")}
                  className="px-3 py-1 bg-eyeTeal-900 hover:bg-eyeTeal-850 border border-eyeGold-400/15 rounded-full text-[10px] font-bold text-gray-200 flex items-center gap-1 transition-colors"
                >
                  <FaClock /> Timings
                </button>
                <button
                  onClick={() => handleSend("About Dr. Anitha")}
                  className="px-3 py-1 bg-eyeTeal-900 hover:bg-eyeTeal-850 border border-eyeGold-400/15 rounded-full text-[10px] font-bold text-gray-200 flex items-center gap-1 transition-colors"
                >
                  <FaUser /> Dr. Anitha Info
                </button>
              </div>
            )}

            {/* Chat Input Footer */}
            <div className="p-3 border-t border-eyeGold-400/20 bg-eyeTeal-950 flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={diagnosticStep > 0 ? "Select options above..." : "Ask AI Assistant..."}
                disabled={diagnosticStep > 0}
                className="flex-1 bg-eyeTeal-900/60 border border-eyeGold-400/30 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-eyeGold-400 font-semibold"
              />
              <button
                onClick={() => handleSend()}
                disabled={!inputText.trim() || diagnosticStep > 0}
                className="bg-eyeGold-500 hover:bg-eyeGold-600 disabled:bg-gray-700 disabled:opacity-40 text-white p-2.5 rounded-xl transition duration-200"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
