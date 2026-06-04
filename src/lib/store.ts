import { Appointment } from '../types';

const STORAGE_KEY = 'akhila_appointments';

export function getAppointments(): Appointment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse appointments from localStorage', e);
  }
  return [];
}

export function saveAppointment(appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment {
  const appointments = getAppointments();
  
  const newAppointment: Appointment = {
    ...appointment,
    id: `apt-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
    status: 'Pending',
    createdAt: new Date().toISOString()
  };
  
  appointments.push(newAppointment);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  return newAppointment;
}

export function updateAppointmentStatus(id: string, status: Appointment['status']): Appointment | null {
  const appointments = getAppointments();
  const index = appointments.findIndex(a => a.id === id);
  if (index !== -1) {
    appointments[index].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    return appointments[index];
  }
  return null;
}
