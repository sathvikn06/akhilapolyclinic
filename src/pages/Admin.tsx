import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, logout, getAccessToken } from '../lib/firebase';
import { getAppointments } from '../lib/store';
import { Appointment, DOCTORS } from '../types';
import { LogOut, RefreshCw, Calendar, Mail, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Admin() {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [syncStatus, setSyncStatus] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setAppointments(getAppointments());
    const unsubscribe = initAuth(
      (u, t) => {
        setUser(u);
        setToken(t);
        setNeedsAuth(false);
      },
      () => setNeedsAuth(true)
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      console.error('Login failed:', err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSyncToSheets = async () => {
    if (!token) return;
    setSyncStatus('Simulating Sheets Sync (requires valid Spreadsheet ID in production)...');
    try {
      const confirmed = window.confirm("Are you sure you want to export all appointments to Google Sheets? This will update the remote data.");
      if (!confirmed) return;
      await new Promise(r => setTimeout(r, 1500));
      setSyncStatus('Sync complete!');
      setTimeout(() => setSyncStatus(''), 3000);
    } catch(e) {
      setSyncStatus('Error syncing.');
    }
  };

  const handleExportCSV = () => {
    if (appointments.length === 0) return;
    const headers = ['Patient Name', 'Mobile', 'Age', 'Gender', 'Doctor ID', 'Date', 'Time', 'Symptoms', 'Status', 'Booking Date'];
    const rows = appointments.map(a => [
      a.patientName, a.mobile, String(a.age), a.gender, a.doctorId, a.preferredDate, a.preferredTime, (a.symptoms || '').replace(/,/g, ''), a.status, new Date(a.createdAt).toLocaleDateString()
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredAppointments = appointments.filter(a => 
    a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.mobile.includes(searchTerm)
  );

  if (needsAuth) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl text-center border border-slate-100">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Admin Portal</h2>
          <p className="text-slate-500 mb-8">Sign in with your Google account to access clinic records and Workspace tools.</p>
          
          <button 
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 px-6 py-3 rounded-full text-slate-700 font-medium hover:bg-slate-50 transition shadow-sm"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            {isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-50 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <div className="bg-white rounded-[32px] p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Workspace connected as {user?.displayName}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest bg-green-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span>
            Live
          </span>
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-lg"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0"><FileSpreadsheet className="w-7 h-7" /></div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Google Sheets</h3>
            <button onClick={handleSyncToSheets} className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-green-600 mt-1">Sync Now &rarr;</button>
          </div>
        </motion.div>
        
        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0"><Calendar className="w-7 h-7" /></div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Calendar</h3>
            <button className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-blue-600 mt-1">Push to Cal &rarr;</button>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0"><Mail className="w-7 h-7" /></div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Gmail Alerts</h3>
            <button className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-red-600 mt-1">Send Batch &rarr;</button>
          </div>
        </motion.div>
      </div>

      {syncStatus && (
        <div className="bg-teal-50 text-teal-700 p-4 rounded-xl font-medium text-xs uppercase tracking-wider animate-pulse border border-teal-100 text-center shadow-sm">
          {syncStatus}
        </div>
      )}

      <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden flex-1">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-900">Recent Appointments</h2>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-white border border-slate-200 rounded-xl w-full sm:w-48 focus:outline-none focus:border-teal-500 shadow-sm" 
            />
            <button onClick={handleExportCSV} className="text-[10px] font-bold uppercase tracking-widest text-slate-600 bg-white border border-slate-200 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition whitespace-nowrap shadow-sm">
              Export CSV
            </button>
            <button onClick={() => setAppointments(getAppointments())} className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-teal-600 shadow-sm">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white text-slate-400 uppercase font-bold text-[10px] tracking-widest border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-slate-50/30">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    No appointments found.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map(apt => {
                  const doctorName = DOCTORS.find(d => d.id === apt.doctorId)?.name || 'Unknown';
                  return (
                    <tr key={apt.id} className="hover:bg-slate-100/50 transition bg-white">
                      <td className="px-6 py-4 font-bold text-slate-800 text-sm">
                        {apt.patientName}<br/>
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{apt.age} yrs • {apt.gender}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-[11px] font-bold tracking-wider">{apt.mobile}</td>
                      <td className="px-6 py-4 text-slate-700 font-semibold text-sm">{doctorName}</td>
                      <td className="px-6 py-4 text-slate-700 text-sm font-semibold">{apt.preferredDate}<br/><span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{apt.preferredTime}</span></td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-yellow-50 text-yellow-700 border border-yellow-200">
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
