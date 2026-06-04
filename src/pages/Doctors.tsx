import { motion } from 'motion/react';
import { DOCTORS } from '../types';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Doctors() {
  return (
    <div className="w-full bg-slate-50 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <div className="bg-white rounded-[32px] p-8 lg:p-12 border border-slate-100 shadow-sm mb-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Our Specialists</h1>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Meet the team of Akhila Poly Clinic</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {DOCTORS.map((doc, idx) => (
          <motion.div 
            key={doc.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-6 hover:border-teal-500 transition-colors"
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-50 shrink-0 border border-slate-100 flex items-center justify-center text-slate-300">
              <Briefcase className="w-10 h-10" />
            </div>
            
            <div className="flex-1 flex flex-col pt-1">
              <h2 className="text-xl font-bold text-slate-900 mb-1">{doc.name}</h2>
              <p className="text-xs text-teal-600 font-semibold mb-3">{doc.specialization}</p>
              
              <div className="space-y-2 mb-6">
                <div className="text-[11px] font-medium text-slate-500 uppercase tracking-tight">
                  <span className="font-bold text-slate-700">Edu:</span> {doc.qualifications}
                </div>
                {doc.experience && (
                  <div className="text-[11px] font-medium text-slate-500 uppercase tracking-tight">
                    <span className="font-bold text-slate-700">Exp:</span> {doc.experience}
                  </div>
                )}
              </div>

              <div className="mt-auto">
                <Link
                  to={`/booking?doctor=${doc.id}`}
                  className="inline-block bg-slate-900 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-teal-700 transition"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
