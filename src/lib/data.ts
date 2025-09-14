import {
  Patient,
  Doctor,
  Guardian,
  MedicalRecord,
  MedicalDocument,
  HealthStat,
  Appointment,
  DailyImprovementStat,
} from "./types";

// --- DATA GENERATION ---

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
];

export const guardians: Guardian[] = Array.from({ length: 10 }, (_, i) => ({
    id: `guard${i + 1}`,
    name: `Guardian ${i + 1}`,
    avatarUrl: `https://picsum.photos/seed/guard${i + 1}/100/100`,
}));

export const patients: Patient[] = Array.from({ length: 50 }, (_, i) => ({
  id: `pat${i + 1}`,
  name: `Patient ${i + 1}`,
  age: Math.floor(Math.random() * 80) + 5,
  gender: i % 2 === 0 ? "Male" : "Female",
  avatarUrl: `https://picsum.photos/seed/pat${i + 1}/100/100`,
  guardianId: guardians[Math.floor(i / 5)].id,
}));


// --- MOCK DATA FOR A SINGLE PATIENT FOR DEMO PURPOSES ---

const DEMO_PATIENT_ID = 'pat1';

export const appointments: Appointment[] = [
  {
    id: "appt1",
    patientId: DEMO_PATIENT_ID,
    date: "2024-08-05",
    time: "10:00 AM",
    doctor: doctors[0],
    reason: "Quarterly Cardiology Check-up",
  },
  {
    id: "appt2",
    patientId: DEMO_PATIENT_ID,
    date: "2024-08-12",
    time: "02:30 PM",
    doctor: doctors[1],
    reason: "Pediatric Follow-up",
  },
  {
    id: 'appt3',
    patientId: DEMO_PATIENT_ID,
    date: '2024-08-20',
    time: '11:00 AM',
    doctor: doctors[0],
    reason: 'Annual Physical Exam',
  },
];

export const medicalRecords: MedicalRecord[] = [
  {
    id: "rec1",
    patientId: DEMO_PATIENT_ID,
    date: "2024-05-15",
    doctor: doctors[0],
    type: "Treatment",
    title: "Angioplasty Follow-up",
    details:
      "Patient recovering well post-procedure. Blood pressure is stable. Continue medication as prescribed.",
  },
  {
    id: "rec2",
    patientId: DEMO_PATIENT_ID,
    date: "2024-05-15",
    doctor: doctors[0],
    type: "Prescription",
    title: "Atorvastatin 20mg",
    details: "Take one tablet daily at bedtime.",
  },
];

export const medicalDocuments: MedicalDocument[] = [
  {
    id: "doc-rec1",
    patientId: DEMO_PATIENT_ID,
    title: "Echocardiogram Results",
    type: "Lab Report",
    uploadDate: "2024-03-20",
    fileUrl: "#",
  },
];

export const healthStats: HealthStat[] = [
  {
    date: "2024-07-15",
    symptoms: "Slight headache in the morning.",
    medicationTaken: true,
    bloodPressure: { systolic: 125, diastolic: 82 },
    notes: "Felt better after taking a short walk.",
  },
  {
    date: "2024-07-16",
    symptoms: "None",
    medicationTaken: true,
    bloodPressure: { systolic: 122, diastolic: 80 },
    notes: "Energy levels were good today."
  },
];

export const healthTrendsData = [
  { date: "Jul 1", systolic: 125, diastolic: 81 },
  { date: "Jul 2", systolic: 126, diastolic: 82 },
  { date: "Jul 3", systolic: 124, diastolic: 80 },
  { date: "Jul 4", systolic: 122, diastolic: 79 },
  { date: "Jul 5", systolic: 123, diastolic: 80 },
  { date: "Jul 6", systolic: 125, diastolic: 81 },
  { date: "Jul 7", systolic: 128, diastolic: 84 },
  { date: "Jul 8", systolic: 127, diastolic: 83 },
  { date: "Jul 9", systolic: 125, diastolic: 82 },
  { date: "Jul 10", systolic: 124, diastolic: 81 },
  { date: "Jul 11", systolic: 123, diastolic: 80 },
  { date: "Jul 12", systolic: 120, diastolic: 80 },
  { date: "Jul 13", systolic: 122, diastolic: 78 },
  { date: "Jul 14", systolic: 118, diastolic: 79 },
  { date: "Jul 15", systolic: 125, diastolic: 82 },
  { date: "Jul 16", systolic: 122, diastolic: 80 },
  { date: "Jul 17", systolic: 128, diastolic: 85 },
  { date: "Jul 18", systolic: 126, diastolic: 83 },
  { date: "Jul 19", systolic: 125, diastolic: 81 },
  { date: "Jul 20", systolic: 124, diastolic: 80 },
];

export const dailyImprovementStats: DailyImprovementStat[] = [
  { date: 'Jun 21', mood: 7, energy: 6 },
  { date: 'Jun 22', mood: 6, energy: 5 },
  { date: 'Jun 23', mood: 8, energy: 7 },
  { date: 'Jun 24', mood: 7, energy: 8 },
  { date: 'Jun 25', mood: 9, energy: 8 },
  { date: 'Jun 26', mood: 8, energy: 7 },
  { date: 'Jun 27', mood: 7, energy: 6 },
  { date: 'Jun 28', mood: 6, energy: 5 },
  { date: 'Jun 29', mood: 8, energy: 7 },
  { date: 'Jun 30', mood: 7, energy: 8 },
  { date: 'Jul 1', mood: 9, energy: 8 },
  { date: 'Jul 2', mood: 8, energy: 7 },
  { date: 'Jul 3', mood: 7, energy: 6 },
  { date: 'Jul 4', mood: 6, energy: 5 },
  { date: 'Jul 5', mood: 8, energy: 7 },
  { date: 'Jul 6', mood: 7, energy: 8 },
  { date: 'Jul 7', mood: 9, energy: 8 },
  { date: 'Jul 8', mood: 8, energy: 7 },
  { date: 'Jul 9', mood: 7, energy: 6 },
  { date: 'Jul 10', mood: 6, energy: 5 },
  { date: 'Jul 11', mood: 8, energy: 7 },
  { date: 'Jul 12', mood: 7, energy: 8 },
  { date: 'Jul 13', mood: 9, energy: 8 },
  { date: 'Jul 14', mood: 8, energy: 7 },
  { date: 'Jul 15', mood: 7, energy: 6 },
  { date: 'Jul 16', mood: 6, energy: 5 },
  { date: 'Jul 17', mood: 8, energy: 7 },
  { date: 'Jul 18', mood: 7, energy: 8 },
  { date: 'Jul 19', mood: 9, energy: 8 },
  { date: 'Jul 20', mood: 8, energy: 7 },
];
