import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaEye, 
  FaMicroscope, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaRedo, 
  FaChevronRight, 
  FaTv, 
  FaInfoCircle, 
  FaDotCircle, 
  FaCheck, 
  FaTimes, 
  FaUserMd,
  FaFileAlt,
  FaPalette
} from 'react-icons/fa';

// Procedural Ishihara Plate Generator Component
const IshiharaPlate = ({ numberText, plateType }) => {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, 200, 200);
    
    // 1. Draw text in offscreen mask canvas
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = 200;
    tempCanvas.height = 200;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.fillStyle = 'black';
    tempCtx.font = 'bold 110px Inter, Arial, sans-serif';
    tempCtx.textAlign = 'center';
    tempCtx.textBaseline = 'middle';
    tempCtx.fillText(numberText, 100, 100);
    const maskData = tempCtx.getImageData(0, 0, 200, 200).data;
    
    // 2. Draw dots on visual canvas
    const spacing = 7;
    const radius = 93;
    
    for (let x = 6; x < 194; x += spacing) {
      for (let y = 6; y < 194; y += spacing) {
        // Distance check from center (100,100)
        const dx = x - 100;
        const dy = y - 100;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > radius) continue;
        
        // Random jitter to look organic
        const jx = Math.max(2, Math.min(198, x + (Math.random() * 4 - 2)));
        const jy = Math.max(2, Math.min(198, y + (Math.random() * 4 - 2)));
        
        // Verify text overlap
        const pixelIdx = (Math.round(jy) * 200 + Math.round(jx)) * 4;
        const isInsideText = maskData[pixelIdx + 3] > 100;
        
        // HSL parameters
        let h, s, l;
        if (plateType === 'demo') {
          // Plate 1: High contrast (12)
          if (isInsideText) {
            h = Math.floor(25 + Math.random() * 15); // bright orange
            s = Math.floor(85 + Math.random() * 15);
            l = Math.floor(55 + Math.random() * 10);
          } else {
            h = Math.floor(150 + Math.random() * 50); // dark teal/green
            s = Math.floor(30 + Math.random() * 20);
            l = Math.floor(35 + Math.random() * 12);
          }
        } else if (plateType === 'red-green') {
          // Plate 2: Red-green deficiency test (8)
          if (isInsideText) {
            h = Math.floor(355 + Math.random() * 20) % 360; // reds
            s = Math.floor(75 + Math.random() * 20);
            l = Math.floor(48 + Math.random() * 10);
          } else {
            h = Math.floor(85 + Math.random() * 55); // greens/yellows
            s = Math.floor(45 + Math.random() * 20);
            l = Math.floor(50 + Math.random() * 10);
          }
        } else if (plateType === 'blue-yellow') {
          // Plate 3: Blue-yellow deficiency test (5)
          if (isInsideText) {
            h = Math.floor(40 + Math.random() * 20); // bright yellow-orange
            s = Math.floor(80 + Math.random() * 20);
            l = Math.floor(52 + Math.random() * 10);
          } else {
            h = Math.floor(180 + Math.random() * 40); // blue/teals
            s = Math.floor(50 + Math.random() * 25);
            l = Math.floor(45 + Math.random() * 12);
          }
        } else {
          // Plate 4: Red-green contrast (29)
          if (isInsideText) {
            h = Math.floor(325 + Math.random() * 30) % 360; // red-pink
            s = Math.floor(70 + Math.random() * 20);
            l = Math.floor(46 + Math.random() * 10);
          } else {
            h = Math.floor(25 + Math.random() * 45); // brown/gray
            s = Math.floor(15 + Math.random() * 15);
            l = Math.floor(50 + Math.random() * 10);
          }
        }
        
        // Random dot diameter
        const r = 2.0 + Math.random() * 2.8;
        
        ctx.beginPath();
        ctx.arc(jx, jy, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${h}, ${s}%, ${l}%)`;
        ctx.fill();
      }
    }
  }, [numberText, plateType]);

  return (
    <canvas 
      ref={canvasRef} 
      width="200" 
      height="200" 
      className="mx-auto border border-slate-200 bg-white rounded-full p-2 shadow-inner"
    />
  );
};

const AIVisionLab = () => {
  const [activeTab, setActiveTab] = useState('color'); // color, astigmatism, strain, report

  // --- GENERAL DIAGNOSTIC STATES FOR REPORT ---
  const [colorResultProfile, setColorResultProfile] = useState(null);
  const [colorResultDescription, setColorResultDescription] = useState(null);
  const [colorTested, setColorTested] = useState(false);

  const [astigmatismResult, setAstigmatismResult] = useState(null); // 'normal', 'detected'
  const [astigmatismAxis, setAstigmatismAxis] = useState([]);
  const [gridDistortions, setGridDistortions] = useState([]);
  const [astigTested, setAstigTested] = useState(false);

  const [strainScore, setStrainScore] = useState(null);
  const [strainBreakdown, setStrainBreakdown] = useState(null);
  const [strainTested, setStrainTested] = useState(false);

  // ==========================================
  // 1. COLOR VISION TEST STATES & LOGIC
  // ==========================================
  const [colorStep, setColorStep] = useState(0); // 0: Intro, 1: Test, 2: Results
  const [activePlateIndex, setActivePlateIndex] = useState(0);
  const [colorAnswers, setColorAnswers] = useState([]);

  const colorPlates = [
    {
      numberText: '12',
      plateType: 'demo',
      options: ['12', '18', 'Nothing', 'I don\'t know'],
      correctAnswer: '12',
      hint: 'This is a high-contrast demonstration plate. Almost everyone should see the number 12.'
    },
    {
      numberText: '8',
      plateType: 'red-green',
      options: ['8', '3', 'Nothing', 'I don\'t know'],
      correctAnswer: '8',
      hint: 'Red-green check. Individuals with red-green color blindness often see "3" or nothing.'
    },
    {
      numberText: '5',
      plateType: 'blue-yellow',
      options: ['5', '2', 'Nothing', 'I don\'t know'],
      correctAnswer: '5',
      hint: 'Blue-yellow check. Individuals with blue-yellow color blindness often see "2" or nothing.'
    },
    {
      numberText: '29',
      plateType: 'contrast',
      options: ['29', '70', 'Nothing', 'I don\'t know'],
      correctAnswer: '29',
      hint: 'Advanced contrast check. Tests sensitivity across similar hue borders.'
    }
  ];

  const startColorTest = () => {
    setColorStep(1);
    setActivePlateIndex(0);
    setColorAnswers([]);
  };

  const handleColorSelection = (selectedOption) => {
    const nextAnswers = [...colorAnswers, selectedOption];
    setColorAnswers(nextAnswers);

    if (activePlateIndex < colorPlates.length - 1) {
      setActivePlateIndex(prev => prev + 1);
    } else {
      // Completed last plate - calculate score
      evaluateColorVision(nextAnswers);
    }
  };

  const evaluateColorVision = (answers) => {
    let correctCount = 0;
    let missedRedGreen = false;
    let missedBlueYellow = false;

    answers.forEach((ans, idx) => {
      const isCorrect = ans === colorPlates[idx].correctAnswer;
      if (isCorrect) {
        correctCount++;
      } else {
        if (colorPlates[idx].plateType === 'red-green' || colorPlates[idx].plateType === 'contrast') {
          missedRedGreen = true;
        }
        if (colorPlates[idx].plateType === 'blue-yellow') {
          missedBlueYellow = true;
        }
      }
    });

    let profile = '';
    let desc = '';

    if (correctCount === 4) {
      profile = 'Normal Color Perception';
      desc = 'Excellent! You correctly identified all the test numbers, indicating normal trichromacy (intact red, green, and blue cones). Your screen color vision is optimal.';
    } else if (missedRedGreen && !missedBlueYellow) {
      profile = 'Potential Red-Green Deficiency';
      desc = 'Indicators of Red-Green color deficiency (such as Deuteranopia or Protanopia) observed. Red-green color blindness is the most common form of hereditary color vision deficiency.';
    } else if (missedBlueYellow && !missedRedGreen) {
      profile = 'Potential Blue-Yellow Deficiency';
      desc = 'Indicators of Blue-Yellow color vision deficiency (Tritanopia) observed. Tritanopia is a rare color vision deficiency where blue and green hues, as well as yellow and violet, can be confused.';
    } else {
      profile = 'Atypical Color Perception';
      desc = 'Atypical responses recorded across multiple color plates. This might be due to display color calibration issues, reflection glare, or atypical color vision. We suggest checking with a specialist.';
    }

    setColorResultProfile(profile);
    setColorResultDescription(desc);
    setColorTested(true);
    setColorStep(2);
  };


  // ==========================================
  // 2. ASTIGMATISM TEST STATES & LOGIC
  // ==========================================
  const [astigStep, setAstigStep] = useState(0); 
  // 0: Intro, 1: Clock Dial Dial test, 2: Interactive Amsler Grid, 3: Results
  
  const clockRays = [
    { label: '12 - 6 (Vertical)', angle: 90, axis: '90°' },
    { label: '1 - 7 (Axis 120)', angle: 60, axis: '120°' },
    { label: '2 - 8 (Axis 150)', angle: 30, axis: '150°' },
    { label: '3 - 9 (Horizontal)', angle: 0, axis: '180°' },
    { label: '4 - 10 (Axis 30)', angle: 330, axis: '30°' },
    { label: '5 - 11 (Axis 60)', angle: 300, axis: '60°' }
  ];

  const toggleRaySelection = (axis) => {
    setAstigmatismAxis(prev => 
      prev.includes(axis) ? prev.filter(item => item !== axis) : [...prev, axis]
    );
  };

  const toggleGridCell = (row, col) => {
    const key = `${row}-${col}`;
    setGridDistortions(prev => 
      prev.includes(key) ? prev.filter(item => item !== key) : [...prev, key]
    );
  };

  const handleAstigClockSubmit = (hasDistortion) => {
    if (!hasDistortion) {
      setAstigmatismAxis([]);
    }
    setAstigStep(2); // Go to grid check
  };

  const handleAstigGridSubmit = () => {
    const isDetected = astigmatismAxis.length > 0 || gridDistortions.length > 0;
    setAstigmatismResult(isDetected ? 'detected' : 'normal');
    setAstigTested(true);
    setAstigStep(3);
  };


  // ==========================================
  // 3. SCREEN FATIGUE INDEX STATES & LOGIC
  // ==========================================
  const [sfiStep, setSfiStep] = useState(0); // 0: Intro, 1: Wizard Qs, 2: Results
  const [sfiPage, setSfiPage] = useState(1); // 1: Usage, 2: Symptoms, 3: Environment

  const [sfiAnswers, setSfiAnswers] = useState({
    hours: 2, // 1: <3h, 2: 3-6h, 3: 6-9h, 4: >9h
    distance: 'normal', // close (<12in), normal (18-28in), far (>28in)
    blinkCheck: false, // rarely blink
    dryness: 1, // 0: Never, 1: Occasional, 2: Frequent
    blurryNear: 1, // 0: Never, 1: Occasional, 2: Frequent
    redness: false,
    lightReflection: false,
    highScreen: false,
    headaches: false
  });

  const handleSfiOptionChange = (key, value) => {
    setSfiAnswers(prev => ({ ...prev, [key]: value }));
  };

  const calculateSfi = () => {
    // 1. Focus Muscle Strain
    let focusScore = 0;
    if (sfiAnswers.hours === 2) focusScore += 30;
    if (sfiAnswers.hours === 3) focusScore += 70;
    if (sfiAnswers.hours === 4) focusScore += 100;
    
    if (sfiAnswers.distance === 'close') focusScore += 30;
    if (sfiAnswers.distance === 'far') focusScore += 10;
    
    if (sfiAnswers.blinkCheck) focusScore += 20;
    if (sfiAnswers.blurryNear === 1) focusScore += 25;
    if (sfiAnswers.blurryNear === 2) focusScore += 50;
    
    focusScore = Math.min(100, Math.round(focusScore));

    // 2. Tear Film Evaporation Risk
    let dryScore = 0;
    if (sfiAnswers.dryness === 1) dryScore += 50;
    if (sfiAnswers.dryness === 2) dryScore += 90;
    if (sfiAnswers.blinkCheck) dryScore += 20;
    if (sfiAnswers.redness) dryScore += 30;
    
    dryScore = Math.min(100, Math.round(dryScore));

    // 3. Ergonomic & Glare Strain
    let ergoScore = 0;
    if (sfiAnswers.lightReflection) ergoScore += 35;
    if (sfiAnswers.highScreen) ergoScore += 25;
    if (sfiAnswers.headaches) ergoScore += 45;
    
    ergoScore = Math.min(100, Math.round(ergoScore));

    const overallScore = Math.round((focusScore + dryScore + ergoScore) / 3);

    setStrainScore(overallScore);
    setStrainBreakdown({
      focus: focusScore,
      tear: dryScore,
      ergo: ergoScore
    });
    setStrainTested(true);
    setSfiStep(2);
  };


  // ==========================================
  // RESET HANDLERS
  // ==========================================
  const resetColor = () => {
    setColorStep(0);
    setActivePlateIndex(0);
    setColorAnswers([]);
  };

  const resetAstig = () => {
    setAstigStep(0);
    setAstigmatismAxis([]);
    setGridDistortions([]);
    setAstigmatismResult(null);
  };

  const resetSfi = () => {
    setSfiStep(0);
    setSfiPage(1);
    setStrainScore(null);
    setStrainBreakdown(null);
  };


  return (
    <section className="bg-gradient-to-b from-[#f1f5f9] to-white py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200" id="ai-vision-lab">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Section */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 bg-eyeGold-500/10 text-eyeGold-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border border-eyeGold-400/20">
            <FaMicroscope className="animate-pulse" /> AI Wellness Hub
          </span>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Interactive <span className="text-eyeTeal-900 font-extrabold">AI Vision Lab</span>
          </h3>
          <div className="w-24 h-1 bg-eyeGold-400 mx-auto rounded-full mb-6"></div>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-600 font-medium">
            Perform self-guided screen assessments of your visual health. These tests assist in early recognition of issues but do not replace clinical eye exams.
          </p>
        </div>

        {/* Outer Panel Container */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 max-w-4xl mx-auto flex flex-col md:flex-row h-auto md:h-[620px]">
          
          {/* Tab Navigation Sidebar */}
          <div className="w-full md:w-[260px] bg-slate-900 text-white p-6 flex flex-col gap-4 justify-between border-b md:border-b-0 md:border-r border-slate-800 flex-shrink-0">
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-eyeGold-400 uppercase tracking-widest px-2">SELECT TEST PANEL</p>
              
              <button
                onClick={() => setActiveTab('color')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition duration-200 flex items-center justify-between ${
                  activeTab === 'color' 
                    ? 'bg-eyeTeal-900 text-white border border-eyeGold-400/30' 
                    : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3"><FaPalette className="text-base" /> Color Vision Check</span>
                {colorTested && <span className="w-2 h-2 rounded-full bg-green-500" />}
              </button>
              
              <button
                onClick={() => setActiveTab('astigmatism')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition duration-200 flex items-center justify-between ${
                  activeTab === 'astigmatism' 
                    ? 'bg-eyeTeal-900 text-white border border-eyeGold-400/30' 
                    : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3"><div className="w-4 h-4 rounded-full border-2 border-current border-dashed flex-shrink-0" /> Astigmatism Check</span>
                {astigTested && <span className="w-2 h-2 rounded-full bg-green-500" />}
              </button>
              
              <button
                onClick={() => setActiveTab('strain')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition duration-200 flex items-center justify-between ${
                  activeTab === 'strain' 
                    ? 'bg-eyeTeal-900 text-white border border-eyeGold-400/30' 
                    : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3"><FaTv className="text-base" /> Screen Fatigue Index</span>
                {strainTested && <span className="w-2 h-2 rounded-full bg-green-500" />}
              </button>

              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={() => setActiveTab('report')}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition duration-200 flex items-center gap-3 ${
                    activeTab === 'report' 
                      ? 'bg-eyeGold-500 text-slate-900 border border-white/20' 
                      : 'text-eyeGold-400 hover:bg-slate-800'
                  }`}
                >
                  <FaFileAlt className="text-base" /> My Vision Report Card
                  {(colorTested || astigTested || strainTested) && !colorStep && (
                    <span className="ml-auto bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full animate-bounce">
                      New
                    </span>
                  )}
                </button>
              </div>
            </div>
            
            <div className="text-[10px] text-gray-500 font-semibold p-2 border-t border-slate-800">
              Diagnostic simulation standard. Always consult your ophthalmologist.
            </div>
          </div>

          {/* Test Display Panel */}
          <div className="flex-1 p-6 md:p-10 bg-slate-50 flex flex-col justify-between overflow-y-auto min-w-0">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: COLOR VISION */}
              {activeTab === 'color' && (
                <motion.div
                  key="color"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="h-full flex flex-col justify-between"
                >
                  {/* Step 0: Instructions */}
                  {colorStep === 0 && (
                    <div className="space-y-6 my-auto text-center md:text-left">
                      <h4 className="text-2xl font-bold text-slate-800 flex items-center gap-2 justify-center md:justify-start">
                        Ishihara Color Perception Test
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                        This test is a simulation of the classic Ishihara plates used to detect red-green or blue-yellow color perception anomalies by finding hidden numbers in dot matrices.
                      </p>
                      
                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2.5 text-xs font-semibold text-slate-700">
                        <h5 className="font-extrabold text-slate-800 uppercase tracking-wider text-[10px] text-eyeTeal-900">Testing Guidelines</h5>
                        <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-eyeGold-500" /> Sit about 2 feet from your monitor with neutral room lighting.</p>
                        <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-eyeGold-500" /> Do not squint or color-filter your monitor screen.</p>
                        <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-eyeGold-500" /> Choose the number you see in the dots for each of the 4 plates.</p>
                      </div>

                      <button
                        onClick={startColorTest}
                        className="bg-eyeTeal-900 hover:bg-eyeTeal-800 text-white font-bold px-6 py-3 rounded-full shadow-md text-sm transition duration-200"
                      >
                        Begin Assessment
                      </button>
                    </div>
                  )}

                  {/* Step 1: Active Plate Check */}
                  {colorStep === 1 && (
                    <div className="flex flex-col items-center justify-center gap-5 my-auto">
                      <div className="text-center">
                        <span className="bg-eyeTeal-950 text-eyeGold-300 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          Plate {activePlateIndex + 1} of 4
                        </span>
                        <p className="text-xs text-slate-500 font-semibold mt-2 max-w-sm leading-relaxed">
                          {colorPlates[activePlateIndex].hint}
                        </p>
                      </div>

                      {/* Canvas Drawing Component */}
                      <IshiharaPlate 
                        numberText={colorPlates[activePlateIndex].numberText} 
                        plateType={colorPlates[activePlateIndex].plateType} 
                      />

                      {/* Select Buttons Options */}
                      <div className="space-y-2 w-full max-w-xs">
                        <p className="text-xs text-slate-500 font-extrabold text-center uppercase tracking-wider">Which number do you see?</p>
                        <div className="grid grid-cols-2 gap-2">
                          {colorPlates[activePlateIndex].options.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => handleColorSelection(opt)}
                              className="bg-white border border-slate-200 hover:bg-eyeTeal-900 hover:text-white font-extrabold py-3.5 px-2 rounded-2xl text-xs shadow-sm transition active:scale-95 cursor-pointer"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Color Results */}
                  {colorStep === 2 && (
                    <div className="space-y-5 my-auto text-center md:text-left">
                      <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold border border-green-200">
                        <FaCheckCircle /> Color Perception Scan Done
                      </div>
                      
                      <h4 className="text-2xl font-extrabold text-slate-800">
                        Color Perception Score:
                      </h4>

                      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm inline-block">
                        <span className="text-[10px] uppercase font-bold text-slate-450 block">Estimated Profile</span>
                        <span className="text-2xl font-black text-eyeTeal-900 mt-1">{colorResultProfile}</span>
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                        <h5 className="font-extrabold text-sm text-slate-850">AI Ophthalmic Insights:</h5>
                        <p className="text-xs md:text-sm text-slate-655 font-medium leading-relaxed">
                          {colorResultDescription}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                          onClick={resetColor}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-855 font-bold px-5 py-2.5 rounded-full text-xs transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FaRedo /> Retest Color Vision
                        </button>
                        <button
                          onClick={() => setActiveTab('report')}
                          className="bg-eyeGold-500 hover:bg-eyeGold-600 text-slate-900 font-bold px-6 py-2.5 rounded-full text-xs transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FaFileAlt /> View Unified Report
                        </button>
                      </div>
                    </div>
                  )}

                </motion.div>
              )}

              {/* TAB 2: ASTIGMATISM */}
              {activeTab === 'astigmatism' && (
                <motion.div
                  key="astigmatism"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="h-full flex flex-col justify-between"
                >
                  {/* Step 0: Intro */}
                  {astigStep === 0 && (
                    <div className="space-y-6 my-auto text-center md:text-left">
                      <h4 className="text-2xl font-bold text-slate-800">
                        Astigmatism & Optical Distortion Check
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                        This test evaluates irregular corneal curvature (astigmatism) and macular distortion. It includes a Clock Dial ray check and an interactive Amsler Grid assessment.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-xs font-semibold text-slate-700">
                        <div className="space-y-1.5">
                          <h5 className="font-extrabold text-eyeTeal-900 uppercase tracking-wider text-[10px]">Test 1: Clock Dial</h5>
                          <p>Analyze a clock dial to check if lines appear uniformly dark or if certain angles look bolded or thick.</p>
                        </div>
                        <div className="space-y-1.5 border-t sm:border-t-0 sm:border-l border-slate-150 pt-2 sm:pt-0 sm:pl-4">
                          <h5 className="font-extrabold text-eyeTeal-900 uppercase tracking-wider text-[10px]">Test 2: Amsler Grid</h5>
                          <p>Observe a fine grid of boxes and mark specific sectors where you experience waviness, blindspots, or grid curve errors.</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setAstigStep(1)}
                        className="bg-eyeTeal-900 hover:bg-eyeTeal-800 text-white font-bold px-6 py-3 rounded-full shadow-md text-sm transition duration-200"
                      >
                        Start Checks
                      </button>
                    </div>
                  )}

                  {/* Step 1: Clock Dial Test */}
                  {astigStep === 1 && (
                    <div className="flex flex-col md:flex-row items-center gap-8 my-auto">
                      <div className="flex-shrink-0 relative flex items-center justify-center">
                        <svg viewBox="0 0 220 220" className="w-48 h-48 bg-white border border-slate-200 rounded-full p-2 shadow-inner">
                          {/* Concentric rings */}
                          <circle cx="110" cy="110" r="100" fill="none" stroke="#f1f5f9" strokeWidth="2" />
                          <circle cx="110" cy="110" r="70" fill="none" stroke="#f1f5f9" strokeWidth="1" />
                          <circle cx="110" cy="110" r="4" fill="#0f172a" />

                          {/* Clock ray lines */}
                          {clockRays.map((ray, index) => {
                            const rad = (ray.angle * Math.PI) / 180;
                            const dx = 95 * Math.cos(rad);
                            const dy = 95 * Math.sin(rad);
                            const isSelected = astigmatismAxis.includes(ray.axis);
                            return (
                              <g 
                                key={index} 
                                className="cursor-pointer group" 
                                onClick={() => toggleRaySelection(ray.axis)}
                              >
                                <line
                                  x1={110 - dx}
                                  y1={110 + dy}
                                  x2={110 + dx}
                                  y2={110 - dy}
                                  stroke="transparent"
                                  strokeWidth="16"
                                />
                                <line
                                  x1={110 - dx}
                                  y1={110 + dy}
                                  x2={110 + dx}
                                  y2={110 - dy}
                                  stroke={isSelected ? '#b8860b' : '#334155'}
                                  strokeWidth={isSelected ? '6' : '2'}
                                  className="transition-all duration-150 group-hover:stroke-eyeTeal-500"
                                />
                              </g>
                            );
                          })}
                        </svg>
                      </div>

                      <div className="space-y-4 flex-1 text-center md:text-left">
                        <span className="bg-eyeGold-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          Astigmatism Dial Test
                        </span>
                        <h4 className="text-lg font-bold text-slate-800">Do any radial rays look darker, bolder, or thicker?</h4>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                          Cover one eye and focus on the center dot. If all lines seem uniform, select "All Uniform". Otherwise, tap the dark lines directly on the dial or choose below.
                        </p>

                        <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
                          {clockRays.map((ray, idx) => (
                            <button
                              key={idx}
                              onClick={() => toggleRaySelection(ray.axis)}
                              className={`text-[10px] px-2.5 py-1.5 rounded-lg border font-bold transition ${
                                astigmatismAxis.includes(ray.axis) 
                                  ? 'bg-eyeGold-500 border-eyeGold-500 text-white' 
                                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {ray.axis}
                            </button>
                          ))}
                        </div>

                        <div className="flex gap-2 pt-2 justify-center md:justify-start">
                          <button
                            onClick={() => handleAstigClockSubmit(false)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-850 font-bold px-4 py-2.5 rounded-full text-xs transition cursor-pointer"
                          >
                            All Lines Look Uniform
                          </button>
                          <button
                            onClick={() => handleAstigClockSubmit(true)}
                            className="bg-eyeTeal-900 hover:bg-eyeTeal-800 text-white font-bold px-5 py-2.5 rounded-full text-xs transition cursor-pointer"
                          >
                            Proceed with Selection
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Interactive Amsler Grid */}
                  {astigStep === 2 && (
                    <div className="flex flex-col md:flex-row items-center gap-8 my-auto">
                      <div className="flex-shrink-0 relative flex items-center justify-center p-2 bg-white border border-slate-250 rounded-2xl shadow-sm">
                        {/* Interactive Amsler grid: 9 x 9 cells */}
                        <div className="grid grid-cols-9 grid-rows-9 w-44 h-44 border border-slate-350 bg-slate-50 select-none relative">
                          {Array.from({ length: 81 }).map((_, index) => {
                            const r = Math.floor(index / 9);
                            const c = index % 9;
                            const isCenter = r === 4 && c === 4;
                            const key = `${r}-${c}`;
                            const isDistorted = gridDistortions.includes(key);
                            return (
                              <div
                                key={index}
                                onClick={() => !isCenter && toggleGridCell(r, c)}
                                className={`border-r border-b border-slate-200 cursor-pointer transition-all flex items-center justify-center relative ${
                                  isDistorted ? 'bg-eyeGold-500/30' : 'hover:bg-slate-200'
                                }`}
                              >
                                {isCenter && (
                                  <div className="w-3.5 h-3.5 bg-slate-900 rounded-full z-10 shadow" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-4 flex-1 text-center md:text-left">
                        <span className="bg-eyeGold-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          Amsler Grid Calibration
                        </span>
                        <h4 className="text-lg font-bold text-slate-800">Do you see lines waving, bending, or disappearing?</h4>
                        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                          Cover one eye and focus on the center dot. If you notice curves, blurriness, or blindspots, tap on the grid sectors to record the distortion pattern. If clear, proceed to results.
                        </p>

                        <div className="bg-slate-100 p-3 rounded-xl border text-[11px] font-bold text-slate-500 max-w-xs mx-auto md:mx-0">
                          {gridDistortions.length === 0 ? (
                            'No distortion sectors marked.'
                          ) : (
                            <span className="text-eyeGold-600 font-extrabold">
                              {gridDistortions.length} distortion cell(s) highlighted.
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2 pt-2 justify-center md:justify-start">
                          <button
                            onClick={() => {
                              setGridDistortions([]);
                              handleAstigGridSubmit();
                            }}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-850 font-bold px-4 py-2.5 rounded-full text-xs transition cursor-pointer"
                          >
                            All Lines Look Straight
                          </button>
                          <button
                            onClick={handleAstigGridSubmit}
                            className="bg-eyeTeal-900 hover:bg-eyeTeal-800 text-white font-bold px-5 py-2.5 rounded-full text-xs transition cursor-pointer"
                          >
                            Compile Grid Results
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Astigmatism Results */}
                  {astigStep === 3 && (
                    <div className="space-y-5 my-auto text-center md:text-left">
                      <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold border border-green-200">
                        <FaCheckCircle /> Astigmatism Scan Finished
                      </div>

                      <h4 className="text-2xl font-bold text-slate-855">
                        Astigmatism Findings:
                      </h4>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                        {astigmatismResult === 'normal' ? (
                          <>
                            <h5 className="font-extrabold text-sm text-green-600 flex items-center gap-2 justify-center md:justify-start">
                              <FaCheck /> No Significant Distortions Mapped
                            </h5>
                            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-semibold">
                              Excellent! Your inputs show uniform refraction axes and straight grid coordinates. This suggests symmetric cornea focus. Continue normal visual hygiene schedules.
                            </p>
                          </>
                        ) : (
                          <>
                            <h5 className="font-extrabold text-sm text-yellow-600 flex items-center gap-2 justify-center md:justify-start">
                              <FaExclamationTriangle /> Potential Distortion Mapped
                            </h5>
                            <p className="text-xs md:text-sm text-slate-605 leading-relaxed font-semibold">
                              {astigmatismAxis.length > 0 && `Astigmatism axis lines selected: ${astigmatismAxis.join(', ')}. `}
                              {gridDistortions.length > 0 && `${gridDistortions.length} irregular grid zone(s) registered on Amsler check. `}
                              These variations might suggest a minor/major astigmatism or macular focus changes. It is advised to review details with an eye specialist.
                            </p>
                          </>
                        )}
                        <p className="text-[10px] text-gray-500 font-semibold italic border-t border-slate-100 pt-2 leading-relaxed">
                          *At our clinic, Dr. Anitha uses high-precision corneal topography map analysis to determine structural astigmatism with absolute precision.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                          onClick={resetAstig}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-855 font-bold px-5 py-2.5 rounded-full text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FaRedo /> Retest Grid
                        </button>
                        <button
                          onClick={() => setActiveTab('report')}
                          className="bg-eyeGold-500 hover:bg-eyeGold-600 text-slate-900 font-bold px-6 py-2.5 rounded-full text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FaFileAlt /> View Unified Report
                        </button>
                      </div>
                    </div>
                  )}

                </motion.div>
              )}

              {/* TAB 3: SCREEN FATIGUE */}
              {activeTab === 'strain' && (
                <motion.div
                  key="strain"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="h-full flex flex-col justify-between"
                >
                  {/* Step 0: Intro */}
                  {sfiStep === 0 && (
                    <div className="space-y-6 my-auto text-center md:text-left">
                      <h4 className="text-2xl font-bold text-slate-800">
                        Screen Fatigue Index (SFI) Estimator
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                        Digital eye strain or Computer Vision Syndrome occurs when daily display screen hours exceed baseline structural tear limits. This wizard maps SFI percentages.
                      </p>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2 text-xs font-semibold text-slate-700">
                        <h5 className="font-extrabold text-[10px] text-eyeTeal-900 uppercase tracking-wider">Metrics Evaluated</h5>
                        <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-eyeGold-500" /> Focus Muscle Strain (accommodative load)</p>
                        <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-eyeGold-500" /> Tear Evaporation Rate (dry eye factor)</p>
                        <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-eyeGold-500" /> Ergonomic glare & posture load</p>
                      </div>

                      <button
                        onClick={() => setSfiStep(1)}
                        className="bg-eyeTeal-900 hover:bg-eyeTeal-850 text-white font-bold px-6 py-3 rounded-full shadow-md text-sm transition duration-200"
                      >
                        Start Questionnaire
                      </button>
                    </div>
                  )}

                  {/* Step 1: Active Questions wizard */}
                  {sfiStep === 1 && (
                    <div className="space-y-5 my-auto">
                      <div className="flex justify-between items-center">
                        <span className="bg-eyeGold-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          SFI Questionnaire: Page {sfiPage} of 3
                        </span>
                        <div className="flex gap-1">
                          {[1, 2, 3].map(page => (
                            <div 
                              key={page} 
                              className={`w-4 h-1.5 rounded-full transition-all ${
                                sfiPage === page ? 'bg-eyeTeal-900 w-6' : 'bg-slate-200'
                              }`} 
                            />
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 min-h-[220px] flex flex-col justify-center">
                        {/* Page 1: Focus & Load */}
                        {sfiPage === 1 && (
                          <div className="space-y-3.5 text-xs font-semibold text-slate-700">
                            <h5 className="font-extrabold text-[10px] uppercase text-eyeTeal-900 tracking-wider">Usage & Accommodation</h5>
                            
                            <div className="space-y-1">
                              <label className="text-slate-500 block">Daily Screen Time (Work + Play):</label>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                {[
                                  { val: 1, label: '< 3 hrs' },
                                  { val: 2, label: '3 - 6 hrs' },
                                  { val: 3, label: '6 - 9 hrs' },
                                  { val: 4, label: '9+ hrs' }
                                ].map(opt => (
                                  <button
                                    key={opt.val}
                                    onClick={() => handleSfiOptionChange('hours', opt.val)}
                                    className={`py-2 px-1 rounded-lg border text-center transition font-bold ${
                                      sfiAnswers.hours === opt.val
                                        ? 'bg-eyeTeal-900 border-eyeGold-400 text-white shadow-sm'
                                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1 pt-1.5">
                              <label className="text-slate-500 block">Typical Working Screen Distance:</label>
                              <div className="grid grid-cols-3 gap-1.5">
                                {[
                                  { val: 'close', label: 'Close (<12 in)' },
                                  { val: 'normal', label: 'Medium (18-28 in)' },
                                  { val: 'far', label: 'Far (>28 in)' }
                                ].map(opt => (
                                  <button
                                    key={opt.val}
                                    onClick={() => handleSfiOptionChange('distance', opt.val)}
                                    className={`py-2 px-1 rounded-lg border text-center transition font-bold ${
                                      sfiAnswers.distance === opt.val
                                        ? 'bg-eyeTeal-900 border-eyeGold-400 text-white shadow-sm'
                                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Page 2: Symptoms */}
                        {sfiPage === 2 && (
                          <div className="space-y-3 text-xs font-semibold text-slate-700">
                            <h5 className="font-extrabold text-[10px] uppercase text-eyeTeal-900 tracking-wider">Ocular Symptoms</h5>
                            
                            <div className="flex items-center justify-between py-1 border-b border-slate-100">
                              <span className="text-slate-650">Dryness, burning, or sandy eye sensation:</span>
                              <div className="flex gap-1">
                                {['Never', 'Sometimes', 'Often'].map((lbl, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleSfiOptionChange('dryness', i)}
                                    className={`px-2.5 py-1 rounded-md text-[10px] border font-bold transition ${
                                      sfiAnswers.dryness === i
                                        ? 'bg-eyeTeal-900 text-white border-eyeGold-400'
                                        : 'bg-slate-50 text-slate-600 border-slate-200'
                                    }`}
                                  >
                                    {lbl}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center justify-between py-1 border-b border-slate-100">
                              <span className="text-slate-650">Temporary blurriness after screen focus:</span>
                              <div className="flex gap-1">
                                {['Never', 'Sometimes', 'Often'].map((lbl, i) => (
                                  <button
                                    key={i}
                                    onClick={() => handleSfiOptionChange('blurryNear', i)}
                                    className={`px-2.5 py-1 rounded-md text-[10px] border font-bold transition ${
                                      sfiAnswers.blurryNear === i
                                        ? 'bg-eyeTeal-900 text-white border-eyeGold-400'
                                        : 'bg-slate-50 text-slate-600 border-slate-200'
                                    }`}
                                  >
                                    {lbl}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center justify-between py-1">
                              <span className="text-slate-650">Eyes look red or fatigued by evening:</span>
                              <div className="flex gap-1.5">
                                {[
                                  { val: true, label: 'Yes' },
                                  { val: false, label: 'No' }
                                ].map(opt => (
                                  <button
                                    key={opt.label}
                                    onClick={() => handleSfiOptionChange('redness', opt.val)}
                                    className={`px-3 py-1 rounded-md text-[10px] border font-bold transition ${
                                      sfiAnswers.redness === opt.val
                                        ? 'bg-eyeTeal-900 text-white border-eyeGold-400'
                                        : 'bg-slate-50 text-slate-600 border-slate-200'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Page 3: Environment */}
                        {sfiPage === 3 && (
                          <div className="space-y-3.5 text-xs font-semibold text-slate-700">
                            <h5 className="font-extrabold text-[10px] uppercase text-eyeTeal-900 tracking-wider">Ergonomics & Workstation</h5>

                            <label className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                              <input
                                type="checkbox"
                                checked={sfiAnswers.blinkCheck}
                                onChange={(e) => handleSfiOptionChange('blinkCheck', e.target.checked)}
                                className="rounded text-eyeTeal-900 focus:ring-eyeTeal-500 w-4.5 h-4.5"
                              />
                              <span>I focus heavily and blink very rarely during work</span>
                            </label>

                            <label className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                              <input
                                type="checkbox"
                                checked={sfiAnswers.lightReflection}
                                onChange={(e) => handleSfiOptionChange('lightReflection', e.target.checked)}
                                className="rounded text-eyeTeal-900 focus:ring-eyeTeal-500 w-4.5 h-4.5"
                              />
                              <span>Room has high reflections, glare, or dark surrounds</span>
                            </label>

                            <label className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                              <input
                                type="checkbox"
                                checked={sfiAnswers.highScreen}
                                onChange={(e) => handleSfiOptionChange('highScreen', e.target.checked)}
                                className="rounded text-eyeTeal-900 focus:ring-eyeTeal-500 w-4.5 h-4.5"
                              />
                              <span>Screen is placed high (above direct eye level)</span>
                            </label>

                            <label className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                              <input
                                type="checkbox"
                                checked={sfiAnswers.headaches}
                                onChange={(e) => handleSfiOptionChange('headaches', e.target.checked)}
                                className="rounded text-eyeTeal-900 focus:ring-eyeTeal-500 w-4.5 h-4.5"
                              />
                              <span>I experience neck stiffness or screen headaches</span>
                            </label>
                          </div>
                        )}
                      </div>

                      {/* Navigation buttons */}
                      <div className="flex justify-between gap-3">
                        {sfiPage > 1 ? (
                          <button
                            onClick={() => setSfiPage(p => p - 1)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold px-5 py-2.5 rounded-full text-xs transition cursor-pointer"
                          >
                            Back
                          </button>
                        ) : (
                          <div />
                        )}

                        {sfiPage < 3 ? (
                          <button
                            onClick={() => setSfiPage(p => p + 1)}
                            className="bg-eyeTeal-900 hover:bg-eyeTeal-850 text-white font-bold px-6 py-2.5 rounded-full text-xs transition ml-auto cursor-pointer"
                          >
                            Next Step
                          </button>
                        ) : (
                          <button
                            onClick={calculateSfi}
                            className="bg-eyeGold-500 hover:bg-eyeGold-600 text-slate-900 font-bold px-6 py-2.5 rounded-full text-xs transition ml-auto cursor-pointer"
                          >
                            Compute SFI Index
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Screen Fatigue Results */}
                  {sfiStep === 2 && (
                    <div className="space-y-6 my-auto text-center md:text-left">
                      <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold border border-green-200">
                        <FaCheckCircle /> SFI Analysis Completed
                      </div>

                      <div className="flex flex-col md:flex-row items-center gap-8">
                        {/* Circular Meter */}
                        <div className="relative w-36 h-36 rounded-full border-4 border-slate-100 flex flex-col items-center justify-center bg-white shadow flex-shrink-0">
                          <span className="text-[10px] uppercase font-bold text-slate-400">Fatigue score</span>
                          <span className="text-4xl font-black text-slate-850 mt-0.5">{strainScore}%</span>
                          <span className={`text-[10px] font-bold mt-1 px-2.5 py-0.5 rounded-full ${
                            strainScore > 60 ? 'bg-red-50 text-red-600' :
                            strainScore >= 30 ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                          }`}>
                            {strainScore > 60 ? 'HIGH RISK' : strainScore >= 30 ? 'MODERATE' : 'LOW RISK'}
                          </span>
                        </div>

                        {/* Metrics Breakdown */}
                        <div className="space-y-3.5 flex-1 w-full text-left">
                          <div>
                            <h4 className="text-xl font-bold text-slate-800">Eye Stress Breakdown</h4>
                            <p className="text-xs text-slate-500 font-semibold">Sub-metric breakdown of screen-induced eye stress:</p>
                          </div>

                          <div className="space-y-2">
                            {/* Focus Muscle fatigue */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs font-bold text-slate-600">
                                <span>Focus Accommodative Strain</span>
                                <span>{strainBreakdown.focus}%</span>
                              </div>
                              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-eyeTeal-500 h-full rounded-full transition-all duration-500" style={{ width: `${strainBreakdown.focus}%` }} />
                              </div>
                            </div>

                            {/* Tear film dry risk */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs font-bold text-slate-600">
                                <span>Tear Film Dryness Factor</span>
                                <span>{strainBreakdown.tear}%</span>
                              </div>
                              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-eyeGold-400 h-full rounded-full transition-all duration-500" style={{ width: `${strainBreakdown.tear}%` }} />
                              </div>
                            </div>

                            {/* Posture Glare strain */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs font-bold text-slate-605">
                                <span>Ergonomic & Glare Load</span>
                                <span>{strainBreakdown.ergo}%</span>
                              </div>
                              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-slate-700 h-full rounded-full transition-all duration-500" style={{ width: `${strainBreakdown.ergo}%` }} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white p-4.5 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-600 leading-relaxed text-left">
                        {strainScore > 60 ? (
                          'Your screen habits place you in a high fatigue tier. Focus on enforcing the 20-20-20 rule: every 20 minutes, look at an object 20 feet away for 20 seconds. Lubricant drops or customized blue-light filters are suggested.'
                        ) : strainScore >= 30 ? (
                          'Moderate visual strain indicated. Minimize dark-room screen usage, adjust display brightness, and schedule minor resting breaks hourly.'
                        ) : (
                          'Low risk mapped! Your focus distance and blinking pacing are within visual stamina parameters. Maintain current ergonomics.'
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                          onClick={resetSfi}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-855 font-bold px-5 py-2.5 rounded-full text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FaRedo /> Retest SFI
                        </button>
                        <button
                          onClick={() => setActiveTab('report')}
                          className="bg-eyeGold-500 hover:bg-eyeGold-600 text-slate-900 font-bold px-6 py-2.5 rounded-full text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FaFileAlt /> View Unified Report
                        </button>
                      </div>
                    </div>
                  )}

                </motion.div>
              )}

              {/* TAB 4: UNIFIED health REPORT CARD */}
              {activeTab === 'report' && (
                <motion.div
                  key="report"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="h-full flex flex-col justify-between"
                >
                  <div className="space-y-5 my-auto">
                    {/* Header */}
                    <div className="border-b border-slate-200 pb-3 flex justify-between items-center">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                          <FaUserMd className="text-eyeTeal-950" /> Unified Visual Health Report
                        </h4>
                        <p className="text-[10px] text-slate-450 font-bold uppercase tracking-wider">Dr. Anitha's Eye Clinic Simulator</p>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-slate-500 border border-slate-200 px-3 py-1 rounded-full font-bold">
                        ID: VIS-{Math.floor(100000 + Math.random() * 900000)}
                      </span>
                    </div>

                    {/* Report Panels Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Color Perception Status Card */}
                      <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-sm space-y-2 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center border-b pb-1.5 mb-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><FaPalette /> 1. Color Vision</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              colorTested ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
                            }`}>{colorTested ? 'PASSED' : 'NOT TESTED'}</span>
                          </div>

                          {colorTested ? (
                            <div className="space-y-2 text-xs font-semibold text-slate-600">
                              <div className="flex justify-between">
                                <span>Estimated Profile:</span>
                              </div>
                              <span className="font-extrabold text-eyeTeal-900 text-[11px] block text-center bg-eyeTeal-50/50 py-1.5 rounded-xl border border-eyeTeal-900/10">
                                {colorResultProfile}
                              </span>
                            </div>
                          ) : (
                            <p className="text-[10px] text-slate-405 font-semibold italic">Complete the color perception test to map chromatic limits.</p>
                          )}
                        </div>

                        {!colorTested && (
                          <button 
                            onClick={() => {
                              resetColor();
                              setActiveTab('color');
                            }}
                            className="w-full text-center border border-eyeTeal-900/10 bg-eyeTeal-50/50 hover:bg-eyeTeal-900 hover:text-white text-eyeTeal-900 font-bold py-2 rounded-xl text-[10px] transition cursor-pointer"
                          >
                            Take Color Test
                          </button>
                        )}
                      </div>

                      {/* Astigmatism Status Card */}
                      <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-sm space-y-2 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center border-b pb-1.5 mb-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><FaDotCircle /> 2. Astigmatism</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              astigTested ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
                            }`}>{astigTested ? 'PASSED' : 'NOT TESTED'}</span>
                          </div>

                          {astigTested ? (
                            <div className="space-y-2 text-xs font-semibold text-slate-600">
                              <div className="flex justify-between">
                                <span>Radial Dial:</span>
                                <span className="font-extrabold text-slate-800">
                                  {astigmatismAxis.length > 0 ? `${astigmatismAxis.length} dark axis` : 'Uniform'}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Amsler Grid:</span>
                                <span className="font-extrabold text-slate-800">
                                  {gridDistortions.length > 0 ? `${gridDistortions.length} areas` : 'No Distortion'}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-slate-405 font-semibold italic">Perform the Astigmatism check to evaluate structural distortion.</p>
                          )}
                        </div>

                        {!astigTested && (
                          <button 
                            onClick={() => {
                              resetAstig();
                              setActiveTab('astigmatism');
                            }}
                            className="w-full text-center border border-eyeTeal-900/10 bg-eyeTeal-50/50 hover:bg-eyeTeal-900 hover:text-white text-eyeTeal-900 font-bold py-2 rounded-xl text-[10px] transition cursor-pointer"
                          >
                            Take Astigmatism Test
                          </button>
                        )}
                      </div>

                      {/* Screen Strain Card */}
                      <div className="bg-white border border-slate-200 p-4.5 rounded-2xl shadow-sm space-y-2 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center border-b pb-1.5 mb-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><FaTv /> 3. Screen Strain</span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              strainTested ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
                            }`}>{strainTested ? 'PASSED' : 'NOT TESTED'}</span>
                          </div>

                          {strainTested ? (
                            <div className="space-y-2 text-xs font-semibold text-slate-600">
                              <div className="flex justify-between">
                                <span>SFI Risk Index:</span>
                                <span className="font-extrabold text-eyeTeal-900">{strainScore}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Tear Dryness:</span>
                                <span className="font-extrabold text-slate-800">{strainBreakdown.tear}%</span>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-slate-405 font-semibold italic">Run the screen fatigue index checklist to map stress profiles.</p>
                          )}
                        </div>

                        {!strainTested && (
                          <button 
                            onClick={() => {
                              resetSfi();
                              setActiveTab('strain');
                            }}
                            className="w-full text-center border border-eyeTeal-900/10 bg-eyeTeal-50/50 hover:bg-eyeTeal-900 hover:text-white text-eyeTeal-900 font-bold py-2 rounded-xl text-[10px] transition cursor-pointer"
                          >
                            Calculate Fatigue
                          </button>
                        )}
                      </div>

                    </div>

                    {/* Summary Diagnosis Box */}
                    <div className="bg-slate-900 text-white p-5 rounded-2xl border border-eyeGold-400/20 shadow-md space-y-2.5">
                      <h5 className="font-bold text-xs uppercase tracking-wider text-eyeGold-400">Interactive Assessment Summary</h5>
                      <p className="text-xs md:text-sm leading-relaxed text-slate-200 font-medium">
                        {(!colorTested && !astigTested && !strainTested) ? (
                          'No active diagnostic modules have been run yet. Please choose one of the panels on the sidebar to start mapping your eye indicators.'
                        ) : (
                          <>
                            {colorResultProfile && `Color vision simulation estimates profile as "${colorResultProfile}". `}
                            {astigmatismResult === 'detected' && 'Signs of optical axis astigmatism or grid distortions mapped. '}
                            {strainScore && `Overall Digital Strain is recorded at ${strainScore}% risk. `}
                            Based on these metrics, we suggest maintaining regular optical blink cycles, practicing display distance boundaries, and scheduling a detailed professional screening for complete accuracy confirmation.
                          </>
                        )}
                      </p>
                      <div className="text-[10px] text-slate-400 border-t border-slate-800 pt-2 flex items-center gap-1.5 font-semibold">
                        <FaInfoCircle className="text-eyeGold-400 flex-shrink-0" />
                        A formal clinical exam includes dilated retinal topography maps, slit-lamp checks, and exact lens prescription sizing.
                      </div>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => {
                        resetColor();
                        resetAstig();
                        resetSfi();
                        setActiveTab('color');
                      }}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-855 font-bold px-5 py-2.5 rounded-full text-xs transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <FaRedo /> Reset All Tests
                    </button>
                    
                    <button
                      onClick={() => {
                        document.getElementById('treatment')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-eyeTeal-900 hover:bg-eyeTeal-800 text-white font-bold px-6 py-2.5 rounded-full text-xs transition duration-200 flex items-center justify-center gap-1.5 ml-auto cursor-pointer"
                    >
                      Book Clinic Ophthalmology Exam
                    </button>
                  </div>
                </motion.div>
              )}
              
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIVisionLab;
