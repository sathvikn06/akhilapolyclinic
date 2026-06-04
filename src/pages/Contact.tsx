import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="w-full bg-slate-50 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <div className="bg-slate-900 rounded-[32px] p-10 md:p-16 text-center shadow-xl relative overflow-hidden">
        <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
          <h1 className="text-4xl font-bold text-white mb-4 tracking-tight">Contact Us</h1>
          <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">We are here to help. Reach out to us for appointments or inquiries.</p>
        </div>
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-teal-600/10 rounded-full blur-3xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 md:p-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Get in Touch</h2>
          
          <div className="space-y-8">
            <div className="flex gap-5 items-center">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1 tracking-tight">Phone</h3>
                <div className="flex flex-col space-y-1">
                  <a href="tel:+919100064929" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-teal-600">+91 9100064929</a>
                  <a href="tel:+919849144929" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-teal-600">+91 9849144929</a>
                </div>
              </div>
            </div>
            
            <div className="flex gap-5 items-center">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1 tracking-tight">Address</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  Vinayaka Nagar Colony,<br />
                  Beside Pallavi School,<br />
                  Hayathnagar - 501505
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-center">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-1 tracking-tight">Clinic Timings</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Mon - Sat: 9:00 AM - 9:00 PM</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sun: 10:00 AM - 1:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-200 rounded-[32px] overflow-hidden min-h-[400px] relative border border-slate-200 shadow-sm">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.7089598138755!2d78.59552577516361!3d17.32958598354774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba100060d45f1%3A0x9e7a0bf747e17a!2sAKHILA%20POLYCLINIC!5e0!3m2!1sen!2sin!4v1780595152397!5m2!1sen!2sin" 
            className="absolute inset-0 w-full h-full border-0" 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
