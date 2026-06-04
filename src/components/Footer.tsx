import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-8 bg-slate-900 w-full pt-12 pb-6 border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-6">
            <div>
              <span className="block font-bold text-2xl text-white leading-tight">Akhila Poly Clinic</span>
              <span className="block text-sm font-medium text-teal-400 mt-1 uppercase tracking-wider">We Care for Your Health</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing modern, patient-focused healthcare to the community in Hayathnagar. Experience premium medical services with our specialist doctors.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">About Clinic</Link></li>
              <li><Link to="/doctors" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">Our Doctors</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">Medical Services</Link></li>
              <li><Link to="/booking" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">Book Appointment</Link></li>
              <li><Link to="/admin" className="text-slate-400 hover:text-white transition-colors text-sm">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  Vinayaka Nagar Colony,<br />
                  Beside Pallavi Model School,<br />
                  Hayathnagar, R.R. District - 501505
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-teal-500 shrink-0" />
                <div className="flex flex-col space-y-1">
                  <a href="tel:+919100064929" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">+91 9100064929</a>
                  <a href="tel:+919849144929" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">+91 9849144929</a>
                  <a href="tel:+917997899305" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">+91 7997899305</a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Clinic Timings</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-500 shrink-0" />
                <span className="text-slate-400 text-sm">
                  Mon - Sat: 9:00 AM - 9:00 PM<br/>
                  Sun: 10:00 AM - 1:00 PM (Prior Appt. Only)
                </span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Akhila Poly Clinic. All rights reserved.
          </p>
          <p className="text-slate-500 flex items-center gap-1 text-sm">
            Made with <Heart className="w-4 h-4 text-red-500" fill="currentColor" /> in Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
