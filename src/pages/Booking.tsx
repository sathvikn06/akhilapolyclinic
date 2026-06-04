import { useState } from 'react';
import { motion } from 'motion/react';
import { DOCTORS } from '../types';
import { saveAppointment } from '../lib/store';
import { Calendar, User, Phone, CheckCircle2 } from 'lucide-react';

export default function Booking() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    mobile: '',
    age: '',
    gender: 'Male' as any,
    doctorId: '',
    preferredDate: '',
    preferredTime: '',
    symptoms: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to local storage for Admin dashboard
    saveAppointment({
      patientName: formData.patientName,
      mobile: formData.mobile,
      age: parseInt(formData.age),
      gender: formData.gender,
      doctorId: formData.doctorId,
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      symptoms: formData.symptoms
    });

    // WhatsApp generation
    const doctorName = DOCTORS.find(d => d.id === formData.doctorId)?.name || 'Selected Doctor';
    const message = `Hello Akhila Poly Clinic,%0A%0A*Appointment Request*%0A%0AName: ${formData.patientName}%0APhone: ${formData.mobile}%0AAge: ${formData.age}%0AGender: ${formData.gender}%0ADoctor: ${doctorName}%0ADate: ${formData.preferredDate}%0ATime: ${formData.preferredTime}%0ASymptoms: ${formData.symptoms}%0A%0APlease confirm my appointment.`;
    
    const whatsappUrl = `https://wa.me/919100064929?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl p-12 shadow-xl border border-slate-100">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Submitted</h2>
          <p className="text-slate-600 mb-8 max-w-sm mx-auto">
            Your appointment request has been recorded. We have redirected you to WhatsApp to confirm the booking directly with our team.
          </p>
          <button onClick={() => setIsSubmitted(false)} className="text-teal-600 font-medium hover:text-teal-700">
            Book another appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 lg:py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-slate-800 mb-4 tracking-tight">Book an Appointment</h1>
        <p className="text-slate-500 text-sm">Fill in the details for instant confirmation.</p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit} 
        className="bg-white/40 backdrop-blur-xl border border-white rounded-[32px] p-6 md:p-10 shadow-2xl space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Patient Name</label>
            <input required type="text" name="patientName" value={formData.patientName} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm" placeholder="John Doe" />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Mobile Number</label>
            <input required type="tel" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm" placeholder="+91 00000 00000" />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Age</label>
            <input required type="number" name="age" value={formData.age} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm" placeholder="e.g. 35" />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="pt-2">
          <div className="mb-6">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Select Doctor</label>
            <select required name="doctorId" value={formData.doctorId} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm">
              <option value="" disabled>Choose a specialist...</option>
              {DOCTORS.map(d => (
                <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Preferred Date</label>
              <input required type="date" name="preferredDate" min={new Date().toISOString().split('T')[0]} value={formData.preferredDate} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm" />
            </div>
            
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Time Slot</label>
              <select required name="preferredTime" value={formData.preferredTime} onChange={handleChange} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm">
                <option value="" disabled>Select time slot...</option>
                <option value="Morning (9AM - 1PM)">Morning (9AM - 1PM)</option>
                <option value="Afternoon (1PM - 5PM)">Afternoon (1PM - 5PM)</option>
                <option value="Evening (5PM - 9PM)">Evening (5PM - 9PM)</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Symptoms (Optional)</label>
            <textarea name="symptoms" value={formData.symptoms} onChange={handleChange} rows={3} className="w-full h-24 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 shadow-sm resize-none" placeholder="Briefly describe your concern..." />
          </div>
        </div>

        <button type="submit" className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-teal-700 transition-colors shadow-xl text-sm">
          Book via WhatsApp
        </button>
        <p className="text-[10px] text-center text-slate-400 mt-2">
          By booking you agree to our patient terms & conditions.
        </p>
      </motion.form>
    </div>
  );
}
