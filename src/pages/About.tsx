import { motion } from 'motion/react';
import { Target, Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full bg-slate-50 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <div className="bg-slate-900 rounded-[32px] py-16 px-8 text-white text-center shadow-xl mb-4 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">About Akhila Poly Clinic</h1>
          <p className="text-sm font-medium text-teal-400 uppercase tracking-widest max-w-2xl mx-auto">Providing advanced healthcare with compassion.</p>
        </div>
        <div className="absolute left-0 bottom-0 w-64 h-64 bg-teal-600/20 rounded-full blur-3xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="bg-white rounded-[32px] p-8 lg:p-12 border border-slate-100 shadow-sm h-full">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Our Story</h2>
          <p className="text-slate-600 mb-4 text-sm font-medium leading-relaxed uppercase tracking-tight">
            Akhila Poly Clinic was established with a singular vision: to bring multispecialty, high-quality medical care to the residents of Hayathnagar and surrounding areas.
          </p>
          <p className="text-slate-600 text-sm font-medium leading-relaxed uppercase tracking-tight">
            We focus on a patient-first approach, combining state-of-the-art medical knowledge with ethical practices. Our team of expert consultants spans across Pulmonology, Paediatrics, Gynaecology, and General Medicine, ensuring comprehensive care for your entire family.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <motion.div whileHover={{ y: -5 }} className="bg-white border border-slate-100 shadow-sm rounded-3xl p-6 flex gap-4 items-center">
            <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0">
              <Target className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm tracking-tight mb-1">Our Mission</h3>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">To provide affordable, accessible healthcare.</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white border border-slate-100 shadow-sm rounded-3xl p-6 flex gap-4 items-center">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm tracking-tight mb-1">Our Vision</h3>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Trusted multispecialty clinic in the region.</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white border border-slate-100 shadow-sm rounded-3xl p-6 flex gap-4 items-center">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm tracking-tight mb-1">Patient Focused</h3>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Centered around comfort and wellbeing.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
