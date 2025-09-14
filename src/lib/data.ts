import {
  Patient,
  Doctor,
  MedicalRecord,
  MedicalDocument,
  HealthStat,
  Appointment,
} from "./types";

export const doctors: Doctor[] = [
  {
    id: "doc1",
    name: "Dr. Evelyn Reed",
    specialty: "Cardiologist",
    avatarUrl: "https://picsum.photos/seed/doc1/100/100",
  },
  {
    id: "doc2",
    name: "Dr. Ben Carter",
    specialty: "Pediatrician",
    avatarUrl: "https://picsum.photos/seed/doc2/100/100",
  },
  {
    id: "doc3",
    name: "Dr. Olivia Chen",
    specialty: "Neurologist",
    avatarUrl: "https://picsum.photos/seed/doc3/100/100",
  },
];

export const patients: Patient[] = [
  {
    id: "pat1",
    name: "Alex Johnson",
    age: 45,
    gender: "Male",
    avatarUrl: "https://picsum.photos/seed/pat1/100/100",
  },
  {
    id: "pat2",
    name: "Maria Garcia",
    age: 8,
    gender: "Female",
    avatarUrl: "https://picsum.photos/seed/pat2/100/100",
  },
  {
    id: "pat3",
    name: "James Smith",
    age: 68,
    gender: "Male",
    avatarUrl: "https://picsum.photos/seed/pat3/100/100",
  },
];

export const medicalRecords: MedicalRecord[] = [
  {
    id: "rec1",
    patientId: "pat1",
    date: "2024-05-15",
    doctor: doctors[0],
    type: "Treatment",
    title: "Angioplasty Follow-up",
    details:
      "Patient recovering well post-procedure. Blood pressure is stable. Continue medication as prescribed.",
  },
  {
    id: "rec2",
    patientId: "pat1",
    date: "2024-05-15",
    doctor: doctors[0],
    type: "Prescription",
    title: "Atorvastatin 20mg",
    details: "Take one tablet daily at bedtime.",
  },
  {
    id: "rec3",
    patientId: "pat2",
    date: "2024-05-20",
    doctor: doctors[1],
    type: "Treatment",
    title: "Annual Check-up",
    details: "Normal growth and development. Vaccinations up to date.",
  },
  {
    id: "rec4",
    patientId: "pat3",
    date: "2024-04-10",
    doctor: doctors[2],
    type: "Report",
    title: "MRI Brain Scan",
    details: "No significant changes observed since the last scan.",
    remarks: "Continue monitoring for any new symptoms. Follow-up in 6 months.",
  },
];

export const medicalDocuments: MedicalDocument[] = [
  {
    id: "doc-rec1",
    patientId: "pat1",
    title: "Echocardiogram Results",
    type: "Lab Report",
    uploadDate: "2024-03-20",
    fileUrl: "#",
  },
  {
    id: "doc-rec2",
    patientId: "pat1",
    title: "Prescription - May 2024",
    type: "Prescription",
    uploadDate: "2024-05-15",
    fileUrl: "#",
  },
  {
    id: "doc-rec3",
    patientId: "pat3",
    title: "Brain MRI Scan",
    type: "Scan",
    uploadDate: "2024-04-11",
    fileUrl: "#",
  },
];

export const healthStats: HealthStat[] = [
  {
    date: "2024-07-15",
    symptoms: "Slight headache in the morning.",
    medicationTaken: true,
    bloodPressure: { systolic: 125, diastolic: 82 },
  },
  {
    date: "2024-07-16",
    symptoms: "None",
    medicationTaken: true,
    bloodPressure: { systolic: 122, diastolic: 80 },
  },
  {
    date: "2024-07-17",
    symptoms: "Feeling tired.",
    medicationTaken: false,
    bloodPressure: { systolic: 128, diastolic: 85 },
  },
];

export const appointments: Appointment[] = [
  {
    id: "appt1",
    date: "2024-08-05",
    time: "10:00 AM",
    doctor: doctors[0],
    reason: "Quarterly Cardiology Check-up",
  },
  {
    id: "appt2",
    date: "2024-08-12",
    time: "02:30 PM",
    doctor: doctors[2],
    reason: "Neurology Follow-up",
  },
];

export const healthTrendsData = [
  { date: "Jul 12", systolic: 120, diastolic: 80 },
  { date: "Jul 13", systolic: 122, diastolic: 78 },
  { date: "Jul 14", systolic: 118, diastolic: 79 },
  { date: "Jul 15", systolic: 125, diastolic: 82 },
  { date: "Jul 16", systolic: 122, diastolic: 80 },
  { date: "Jul 17", systolic: 128, diastolic: 85 },
  { date: "Jul 18", systolic: 126, diastolic: 83 },
];
