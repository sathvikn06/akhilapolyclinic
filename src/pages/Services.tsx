import { motion } from 'motion/react';
import { SERVICES } from '../types';
import { Stethoscope, Activity, Wind, Baby, Pill } from 'lucide-react';
import { Link } from 'react-router-dom';

const getIcon = (id: string) => {
  switch(id) {
    case 'obg': return <Stethoscope className="w-8 h-8" />;
    case 'gen-med': return <Activity className="w-8 h-8" />;
    case 'pulmonology': return <Wind className="w-8 h-8" />;
    case 'paediatrics': return <Baby className="w-8 h-8" />;
    case 'pharmacy': return <Pill className="w-8 h-8" />;
    default: return <Activity className="w-8 h-8" />;
  }
}

export default function Services() {
  return (
    <div className="w-full bg-slate-50 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <div className="bg-white rounded-[32px] p-8 lg:p-12 border border-slate-100 shadow-sm mb-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Medical Services</h1>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Comprehensive core healthcare facilities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s, idx) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col h-full hover:border-teal-500 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
              {getIcon(s.id)}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">{s.name}</h3>
            <p className="text-xs text-slate-500 mb-8 flex-1 leading-relaxed font-medium uppercase tracking-tight">
              {s.description}
            </p>
            
            <Link 
              to="/booking"
              className="mt-auto block text-center w-full bg-slate-900 hover:bg-teal-700 text-white text-[11px] uppercase tracking-widest font-bold py-3 rounded-xl transition"
            >
              Schedule Visit
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
