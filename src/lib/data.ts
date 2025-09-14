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

const firstNames = ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen", "Christopher", "Nancy", "Daniel", "Lisa", "Matthew", "Margaret", "Anthony", "Betty", "Donald", "Sandra", "Mark", "Ashley", "Paul", "Dorothy", "Steven", "Kimberly", "Andrew", "Emily", "Kenneth", "Donna", "Joshua", "Michelle", "Kevin", "Carol", "Brian", "Amanda", "George", "Melissa", "Edward", "Deborah", "Ronald", "Stephanie"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts", "Gomez"];
const medicalSpecialties = ["Cardiologist", "Pediatrician", "Neurologist", "Dermatologist", "Oncologist", "Orthopedist"];
const appointmentReasons = ["Quarterly Check-up", "Follow-up", "Annual Physical Exam", "New Symptom Consultation", "Medication Review"];
const recordTypes: MedicalRecord['type'][] = ["Treatment", "Prescription", "Report"];
const documentTypes: MedicalDocument['type'][] = ["Lab Report", "Scan", "Prescription"];

const generateUniqueName = (usedNames: Set<string>): string => {
  let name;
  do {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    name = `${firstName} ${lastName}`;
  } while (usedNames.has(name));
  usedNames.add(name);
  return name;
};

const usedNames = new Set<string>();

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
usedNames.add("Dr. Evelyn Reed");
usedNames.add("Dr. Ben Carter");


export const guardians: Guardian[] = Array.from({ length: 10 }, (_, i) => ({
    id: `guard${i + 1}`,
    name: generateUniqueName(usedNames),
    avatarUrl: `https://picsum.photos/seed/guard${i + 1}/100/100`,
}));

export const patients: Patient[] = Array.from({ length: 50 }, (_, i) => ({
  id: `pat${i + 1}`,
  name: generateUniqueName(usedNames),
  age: Math.floor(Math.random() * 80) + 5,
  gender: i % 2 === 0 ? "Male" : "Female",
  avatarUrl: `https://picsum.photos/seed/pat${i + 1}/100/100`,
  guardianId: guardians[Math.floor(i / 5)].id,
}));


// --- MOCK DATA GENERATION FOR ALL PATIENTS ---

const generatePastDate = (daysAgo: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
}

export const appointments: Appointment[] = patients.flatMap(patient => 
    Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + (i * 10) + Math.floor(Math.random() * 10)); // Upcoming appointments
        return {
            id: `appt-${patient.id}-${i}`,
            patientId: patient.id,
            date: date.toISOString().split('T')[0],
            time: `${Math.floor(Math.random() * 8) + 9}:00 AM`,
            doctor: doctors[Math.floor(Math.random() * doctors.length)],
            reason: appointmentReasons[Math.floor(Math.random() * appointmentReasons.length)],
        }
    })
);


export const medicalRecords: MedicalRecord[] = patients.flatMap(patient => 
    Array.from({ length: Math.floor(Math.random() * 5) + 2 }, (_, i) => ({
        id: `rec-${patient.id}-${i}`,
        patientId: patient.id,
        date: generatePastDate(i * 30 + Math.floor(Math.random() * 20)),
        doctor: doctors[Math.floor(Math.random() * doctors.length)],
        type: recordTypes[Math.floor(Math.random() * recordTypes.length)],
        title: `Record entry #${i + 1}`,
        details: `Details for patient ${patient.name} for record #${i + 1}.`,
    }))
);

export const medicalDocuments: MedicalDocument[] = patients.flatMap(patient => 
    Array.from({ length: Math.floor(Math.random() * 4) }, (_, i) => ({
        id: `doc-${patient.id}-${i}`,
        patientId: patient.id,
        title: `${documentTypes[i % documentTypes.length]} for ${patient.name}`,
        type: documentTypes[i % documentTypes.length],
        uploadDate: generatePastDate(i * 60 + Math.floor(Math.random() * 30)),
        fileUrl: "#",
    }))
);

export const healthStats: HealthStat[] = patients.flatMap(patient => 
    Array.from({ length: 15 }, (_, i) => ({
        date: generatePastDate(i).split('T')[0],
        patientId: patient.id,
        symptoms: Math.random() > 0.5 ? "Slight headache" : "None",
        medicationTaken: Math.random() > 0.3,
        bloodPressure: { 
            systolic: 110 + Math.floor(Math.random() * 20),
            diastolic: 70 + Math.floor(Math.random() * 15)
        },
        notes: `Notes for day ${i+1}.`,
    }))
);


// --- MOCK DATA FOR CHARTS (Aggregated/Sampled) ---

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
