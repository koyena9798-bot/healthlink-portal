'use server';
/**
 * @fileOverview An AI agent that summarizes at-risk patients for a doctor or guardian.
 *
 * - summarizeAtRiskPatients - Identifies patients who may need attention.
 * - SummarizeAtRiskPatientsInput - The input type for the function.
 * - SummarizeAtRiskPatientsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { Patient, HealthStat, MedicalRecord } from '@/lib/types';

// Define the structure for a single patient's data passed to the AI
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


export async function summarizeAtRiskPatients(input: SummarizeAtRiskPatientsInput): Promise<SummarizeAtRiskPatientsOutput> {
  return summarizeAtRiskPatientsFlow(input);
}


const prompt = ai.definePrompt({
  name: 'summarizeAtRiskPatientsPrompt',
  input: { schema: SummarizeAtRiskPatientsInputSchema },
  output: { schema: SummarizeAtRiskPatientsOutputSchema },
  prompt: `You are an expert medical assistant AI. Your task is to analyze health data for a list of {{patientCount}} patients and identify up to 5 individuals who are most "at-risk" and require immediate attention from a healthcare provider.

Analyze the provided patient data, which includes recent health stats (blood pressure, blood sugar, symptoms) and medical records.

Identify at-risk patients based on the following criteria, in order of importance:
1.  **Critical Vitals:** Significantly high or low blood pressure (e.g., systolic > 160 or < 100) or blood sugar (e.g., > 200 mg/dL).
2.  **Concerning Symptoms:** Reports of severe or persistent symptoms like "chest pain," "dizziness," or "shortness of breath."
3.  **Negative Trends:** A clear negative trend in vitals over the past few days.
4.  **Medication Adherence:** Repeatedly missed medications, especially for critical conditions.

For each at-risk patient you identify, provide a concise, one-sentence summary explaining the primary reason for the flag. Focus on the most critical issue.

Example output summary: "John Doe: Reported symptoms of severe dizziness and has consistently high blood pressure readings."

Do not flag more than 5 patients. If no patients meet the at-risk criteria, return an empty array.

Patient Data:
{{#each patients}}
- Patient ID: {{id}}
- Name: {{name}}
- Age: {{age}}
- Gender: {{gender}}
- Recent Health Stats:
  {{#each healthStats}}
  - Date: {{date}}, BP: {{#if bloodPressure}}{{bloodPressure.systolic}}/{{bloodPressure.diastolic}}{{else}}N/A{{/if}}, Sugar: {{#if bloodSugar}}{{bloodSugar}} mg/dL{{else}}N/A{{/if}}, Symptoms: {{#if symptoms}}{{symptoms}}{{else}}None{{/if}}, Meds Taken: {{#if medicationTaken}}Yes{{else}}No{{/if}}
  {{/each}}
- Recent Medical Records:
  {{#each medicalRecords}}
  - Date: {{date}}, Type: {{type}}, Title: {{title}}
  {{/each}}
---
{{/each}}
`,
});

const summarizeAtRiskPatientsFlow = ai.defineFlow(
  {
    name: 'summarizeAtRiskPatientsFlow',
    inputSchema: SummarizeAtRiskPatientsInputSchema,
    outputSchema: SummarizeAtRiskPatientsOutputSchema,
  },
  async (input) => {
    // Limit the data passed to the model to avoid exceeding token limits
    const processedInput = {
      ...input,
      patients: input.patients.map(p => ({
        ...p,
        healthStats: p.healthStats.slice(0, 7), // Last 7 days of stats
        medicalRecords: p.medicalRecords.slice(0, 3), // Last 3 records
      }))
    }
    
    const { output } = await prompt(processedInput);
    if (!output) {
      return { atRiskPatients: [] };
    }
    return output;
  }
);
