import { z } from 'zod';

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
  symptoms: string;
  notes?: string;
  medicationTaken: boolean;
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


// Schemas for AI Flows

const PatientDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  age: z.number(),
  gender: z.string(),
  healthStats: z.array(z.object({
    date: z.string(),
    symptoms: z.string().optional(),
    medicationTaken: z.boolean().optional(),
    bloodPressure: z.object({ systolic: z.number(), diastolic: z.number() }).optional(),
    temperature: z.number().optional(),
    bloodSugar: z.number().optional(),
  })),
  medicalRecords: z.array(z.object({
    date: z.string(),
    type: z.string(),
    title: z.string(),
    details: z.string(),
  })),
});

export const SummarizeAtRiskPatientsInputSchema = z.object({
  patients: z.array(PatientDataSchema).describe("An array of patient data objects."),
  patientCount: z.number().describe("The number of patients to analyze."),
});
export type SummarizeAtRiskPatientsInput = z.infer<typeof SummarizeAtRiskPatientsInputSchema>;

export const SummarizeAtRiskPatientsOutputSchema = z.object({
  atRiskPatients: z
    .array(
      z.object({
        patientId: z.string().describe('The ID of the at-risk patient.'),
        name: z.string().describe("The patient's name."),
        summary: z
          .string()
          .describe(
            'A concise, one-sentence summary of why the patient is considered at-risk.'
          ),
      })
    )
    .describe('A list of patients identified as needing attention.'),
});
export type SummarizeAtRiskPatientsOutput = z.infer<typeof SummarizeAtRiskPatientsOutputSchema>;
