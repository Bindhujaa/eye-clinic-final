import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCalendarAlt, FaPhoneAlt, FaEnvelopeOpenText } from 'react-icons/fa';
import { APPOINTMENT_EMAIL } from '../config';
import { treatments } from './Treatments';

const AppointmentModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    service: treatments[0]?.title || '',
    date: '',
    timeSlot: 'Morning (9:30 AM - 12:30 PM)',
    message: ''
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Generate detailed email content
    const emailSubject = `New Eye Appointment Booking: ${formData.name}`;
    const emailBody = `Dr. Anitha's Eye Clinic Appointment Booking Request

======================================
PATIENT DETAILS:
======================================
Patient Name : ${formData.name}
Age          : ${formData.age} Years Old
Phone Number : ${formData.phone}

======================================
APPOINTMENT DETAILS:
======================================
Preferred Service : ${formData.service}
Preferred Date    : ${formData.date}
Preferred Slot    : ${formData.timeSlot}

======================================
ADDITIONAL NOTES / SYMPTOMS:
======================================
${formData.message || 'No additional notes provided.'}

======================================
Thank you. Please send this email to confirm your request. Dr. Anitha's clinic staff will contact the patient at the convenience.`;

    // Launch mailto redirect
    const mailtoUrl = `mailto:${APPOINTMENT_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoUrl;

    // Show Success Step
    setIsSuccess(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      age: '',
      phone: '',
      service: treatments[0]?.title || '',
      date: '',
      timeSlot: 'Morning (9:30 AM - 12:30 PM)',
      message: ''
    });
    setIsSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleReset}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal content glass container */}
        <motion.div 
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-xl w-full border border-slate-100 z-10"
        >
          {/* Close button */}
          <button 
            onClick={handleReset}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors z-20"
          >
            <FaTimes className="w-5 h-5" />
          </button>

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
              <div className="text-center space-y-1.5 pb-2 border-b border-slate-100">
                <div className="inline-flex items-center justify-center p-2 rounded-xl bg-eyeTeal-50 text-eyeTeal-900 border border-eyeTeal-100 mb-1">
                  <FaCalendarAlt className="w-5 h-5 text-eyeGold-500" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">Book Appointment</h3>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Dr. Anitha's Eye Clinic, Attur</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Patient Name */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Patient Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all bg-white text-slate-800"
                  />
                </div>

                {/* Age */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Patient Age *</label>
                  <input
                    type="number"
                    name="age"
                    required
                    min="1"
                    max="120"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all bg-white text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Contact Phone */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Enter mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all bg-white text-slate-800"
                  />
                </div>

                {/* Select Service */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Preferred Service *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all bg-white text-slate-800 cursor-pointer"
                  >
                    {treatments.map((t, i) => (
                      <option key={i} value={t.title} className="bg-white text-slate-800">
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Appointment Date */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Appointment Date *</label>
                  <input
                    type="date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all bg-white text-slate-800"
                  />
                </div>

                {/* Time Slot */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Preferred Time Slot *</label>
                  <select
                    name="timeSlot"
                    value={formData.timeSlot}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all bg-white text-slate-800 cursor-pointer"
                  >
                    <option value="Morning (9:30 AM - 12:30 PM)" className="bg-white text-slate-800">Morning (9:30 AM - 12:30 PM)</option>
                    <option value="Afternoon (1:30 PM - 4:30 PM)" className="bg-white text-slate-800">Afternoon (1:30 PM - 4:30 PM)</option>
                    <option value="Evening (5:30 PM - 9:30 PM)" className="bg-white text-slate-800">Evening (5:30 PM - 9:30 PM)</option>
                  </select>
                </div>
              </div>

              {/* Message Notes */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Symptoms / Additional Notes</label>
                <textarea
                  name="message"
                  rows="2"
                  placeholder="Describe any vision issues or notes (optional)"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-eyeTeal-900 focus:border-transparent transition-all resize-none bg-white text-slate-800"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-eyeTeal-900 to-eyeTeal-800 hover:from-eyeTeal-800 hover:to-eyeTeal-700 text-white font-bold py-3.5 px-6 rounded-xl transition duration-300 shadow-md hover:shadow-lg text-sm tracking-wider uppercase border border-eyeGold-400/20"
                >
                  Book Appointment
                </button>
              </div>
            </form>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-8 text-center space-y-6"
            >
              <div className="inline-flex items-center justify-center p-4 rounded-full bg-green-50 text-green-600 border border-green-100">
                <FaEnvelopeOpenText className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-slate-900">Email Draft Opened!</h3>
                <p className="text-sm text-slate-600 font-semibold leading-relaxed max-w-sm mx-auto">
                  Your local email app has been opened with the patient details pre-filled. Please click <strong>Send</strong> in your email client to forward the request to the clinic coordinator.
                </p>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mt-4 text-xs text-left text-slate-500 font-semibold space-y-1">
                  <p><strong>Recipient Email:</strong> {APPOINTMENT_EMAIL}</p>
                  <p><strong>Patient Name:</strong> {formData.name}</p>
                  <p><strong>Preferred Date:</strong> {formData.date}</p>
                  <p><strong>Service Requested:</strong> {formData.service}</p>
                </div>
              </div>
              <div>
                <button
                  onClick={handleReset}
                  className="bg-eyeTeal-900 hover:bg-eyeTeal-800 text-white font-bold py-3 px-8 rounded-xl transition duration-300 text-sm tracking-wider uppercase"
                >
                  Done
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AppointmentModal;
