import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Doctors', path: '/doctors' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 max-w-[1400px] mx-auto">
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            A
          </div>
          <div>
            <span className="block font-bold text-lg lg:text-xl text-slate-800 tracking-tight leading-none">Akhila Poly Clinic</span>
            <span className="block text-[9px] lg:text-[10px] font-semibold text-teal-600 tracking-widest uppercase mt-0.5">We Care for Your Health</span>
          </div>
        </Link>
      </div>

      {/* Desktop Nav */}
      <div className="hidden lg:flex items-center gap-6">
        <nav className="flex gap-6 text-sm font-medium text-slate-600">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "transition-colors",
                location.pathname === link.path
                  ? "text-teal-600 font-bold"
                  : "hover:text-teal-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <Link
          to="/booking"
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-red-100 transition-all border border-red-600"
        >
          <Phone className="w-4 h-4" />
          EMERGENCY: +91 9100064929
        </Link>
      </div>

      <div className="lg:hidden flex items-center gap-3">
        <Link
          to="/booking"
          className="bg-red-500 text-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm"
        >
          EMERGENCY
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-slate-500 focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-slate-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-3 rounded-md text-base font-medium",
                    location.pathname === link.path
                      ? "bg-teal-50 text-teal-700"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-4">
                <a href="tel:+919100064929" className="flex items-center justify-center gap-2 text-slate-700 font-medium py-2 rounded-md hover:bg-slate-50">
                  <Phone className="w-5 h-5 text-teal-600" />
                  <span>Call +91 9100064929</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
