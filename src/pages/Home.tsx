import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Phone, Clock, Stethoscope, Calendar, User } from 'lucide-react';
import { DOCTORS, SERVICES } from '../types';

export default function Home() {
  return (
    <div className="w-full h-full p-4 md:p-6 lg:p-8 flex flex-col gap-6 bg-slate-50">
      
      {/* Hero Section */}
      <div className="bg-teal-700 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden flex flex-col justify-center min-h-[300px] md:min-h-[400px] shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-white">Advanced Healthcare in Hayathnagar</h1>
            <p className="text-teal-100 text-sm md:text-lg max-w-xl mb-8 leading-relaxed">Expert medical consultation and diagnostics for your family's wellbeing, located conveniently beside Pallavi Model School.</p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-lg transition-transform hover:-translate-y-1"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute right-0 top-0 h-full w-2/3 md:w-1/3 bg-teal-600/30 skew-x-[-20deg] translate-x-12 md:translate-x-16" />
      </div>

      {/* Services Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {SERVICES.map((s, idx) => (
          <Link
            key={s.id}
            to="/services"
            className="bg-white p-4 md:p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center hover:border-teal-500 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 bg-slate-50 group-hover:bg-teal-50 group-hover:text-teal-600 text-slate-500 rounded-full flex items-center justify-center mb-3 transition-colors">
              <Stethoscope className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{s.name}</span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Doctors Section */}
        <div className="lg:col-span-8 flex flex-col gap-4 min-h-0">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 pl-2">Our Specialists</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            {DOCTORS.slice(0, 4).map((doc, idx) => (
              <div key={doc.id} className="bg-white rounded-2xl border border-slate-100 p-4 flex flex-col sm:flex-row gap-4 shadow-sm items-start sm:items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-slate-50 flex items-center justify-center">
                    <User className="w-8 h-8 text-slate-300" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800 text-base leading-tight mb-1">{doc.name}</h4>
                  <p className="text-[11px] text-teal-600 font-semibold mb-1">{doc.qualifications}</p>
                  <p className="text-[10px] text-slate-500 leading-tight uppercase tracking-tight">{doc.specialization}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Right Column */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 pl-2">Quick Info</h3>
          <div className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-teal-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Open Hours</p>
                <p className="text-sm font-semibold text-slate-800">Mon-Sat: 9AM - 9PM</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Reception</p>
                <p className="text-sm font-semibold text-slate-800">+91 9100064929</p>
              </div>
            </div>
            
            <Link to="/booking" className="mt-4 bg-teal-50 text-teal-700 font-bold py-3 rounded-2xl text-center text-sm border border-teal-100 hover:bg-teal-100 transition-colors">
              Request Call Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
