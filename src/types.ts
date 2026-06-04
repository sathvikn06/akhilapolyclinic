export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  specialization: string;
  experience?: string;
  image?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  mobile: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  doctorId: string;
  preferredDate: string;
  preferredTime: string;
  symptoms: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-balasaraswathi',
    name: 'Dr. M. Balasaraswathi',
    qualifications: 'MBBS (OSM), MS OBG (Gandhi)',
    specialization: 'Obstetrics & Gynaecology, Infertility Specialist',
    experience: 'Professor GMC Siddipet'
  },
  {
    id: 'dr-mallikarjun',
    name: 'Dr. Mallikarjun Dindu',
    qualifications: 'MBBS (KMC), DA (MMC), MD Respiratory Medicine (Gandhi)',
    specialization: 'Pulmonology / Respiratory Medicine',
  },
  {
    id: 'dr-tirupathi',
    name: 'Dr. A. Tirupathi',
    qualifications: 'MBBS, MD (Paediatrics)',
    specialization: 'Consultant Pediatrician',
  },
  {
    id: 'dr-purushotham',
    name: 'Dr. A. Purushotham Raju',
    qualifications: 'MBBS, MD (Paediatrics)',
    specialization: 'Consultant Pediatrician',
  },
  {
    id: 'dr-vivek',
    name: 'Dr. Vivek',
    qualifications: 'MBBS, MD (General Medicine)',
    specialization: 'General Medicine',
    experience: 'Gandhi Medical College'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'obg',
    name: 'Obstetrics & Gynaecology',
    description: "Comprehensive care for women's health, maternity, and infertility treatments.",
    icon: 'Stethoscope'
  },
  {
    id: 'gen-med',
    name: 'General Medicine',
    description: 'Diagnosis and treatment of adult diseases, preventive medicine, and primary care.',
    icon: 'Activity'
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology',
    description: 'Expert care for respiratory diseases, asthma, COPD, and lung conditions.',
    icon: 'Wind'
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics',
    description: 'Specialized healthcare for infants, children, and adolescents.',
    icon: 'Baby'
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    description: 'Well-stocked pharmacy providing quality medicines and healthcare products.',
    icon: 'Pill'
  }
];
