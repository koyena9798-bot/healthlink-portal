import {
  Patient,
  Doctor,
  MedicalRecord,
  MedicalDocument,
  HealthStat,
  Appointment,
  DailyImprovementStat,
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
  {
    id: 'pat4',
    name: 'Emily White',
    age: 32,
    gender: 'Female',
    avatarUrl: 'https://picsum.photos/seed/pat4/100/100',
  },
  {
    id: 'pat5',
    name: 'Michael Brown',
    age: 55,
    gender: 'Male',
    avatarUrl: 'https://picsum.photos/seed/pat5/100/100',
  },
  {
    id: 'pat6',
    name: 'Jessica Davis',
    age: 28,
    gender: 'Female',
    avatarUrl: 'https://picsum.photos/seed/pat6/100/100',
  },
  {
    id: 'pat7',
    name: 'David Wilson',
    age: 72,
    gender: 'Male',
    avatarUrl: 'https://picsum.photos/seed/pat7/100/100',
  },
  {
    id: 'pat8',
    name: 'Sophia Martinez',
    age: 12,
    gender: 'Female',
    avatarUrl: 'https://picsum.photos/seed/pat8/100/100',
  },
  {
    id: 'pat9',
    name: 'Daniel Anderson',
    age: 41,
    gender: 'Male',
    avatarUrl: 'https://picsum.photos/seed/pat9/100/100',
  },
  {
    id: 'pat10',
    name: 'Linda Thomas',
    age: 61,
    gender: 'Female',
    avatarUrl: 'https://picsum.photos/seed/pat10/100/100',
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
    doctor: doctors[0],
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
    notes: "Felt better after taking a short walk.",
  },
  {
    date: "2024-07-16",
    symptoms: "None",
    medicationTaken: true,
    bloodPressure: { systolic: 122, diastolic: 80 },
    notes: "Energy levels were good today."
  },
  {
    date: "2024-07-17",
    symptoms: "Feeling tired.",
    medicationTaken: false,
    bloodPressure: { systolic: 128, diastolic: 85 },
    notes: "Skipped evening medication by mistake. Feeling a bit off.",
  },
  {
    date: '2024-07-18',
    symptoms: 'Feeling great',
    medicationTaken: true,
    bloodPressure: {systolic: 120, diastolic: 78},
    notes: "Guardian note: Patient seems to be in good spirits."
  },
  {
    date: '2024-07-19',
    symptoms: 'Knee pain after jogging.',
    medicationTaken: false,
    notes: "Doctor's note: Advised patient to rest and apply ice. If pain persists, schedule a visit."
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
    doctor: doctors[1],
    reason: "Pediatric Follow-up",
  },
  {
    id: 'appt3',
    date: '2024-08-20',
    time: '11:00 AM',
    doctor: doctors[0],
    reason: 'Annual Physical Exam',
  },
  {
    id: 'appt4',
    date: '2024-09-01',
    time: '09:00 AM',
    doctor: doctors[1],
    reason: 'Follow-up on skin condition',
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
