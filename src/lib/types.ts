export type UserRole = "patient" | "guardian" | "doctor" | null;

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  avatarUrl: string;
  guardianId?: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
};

export type Guardian = {
    id: string;
    name: string;
    avatarUrl: string;
};

export type MedicalRecord = {
  id: string;
  patientId: string;
  date: string;
  doctor: Doctor;
  type: "Treatment" | "Prescription" | "Report";
  title: string;
  details: string;
  remarks?: string;
};

export type MedicalDocument = {
  id: string;
  patientId: string;
  title: string;
  type: "Lab Report" | "Scan" | "Prescription";
  uploadDate: string;
  fileUrl: string;
};

export type HealthStat = {
  date: string;
  patientId: string;
  symptoms?: string;
  notes?: string;
  medicationTaken?: boolean;
  bloodPressure?: {
    systolic: number;
    diastolic: number;
  };
  temperature?: number;
  bloodSugar?: number;
};

export type Appointment = {
  id: string;
  patientId: string;
  date: string;
  time: string;
  doctor: Doctor;
  reason: string;
};

export type DailyImprovementStat = {
  date: string;
  mood: number;
  energy: number;
};
