"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  patients as allPatients,
  healthStats,
  medicalRecords,
} from "@/lib/data";
import { Patient, UserRole } from "@/lib/types";
import { ArrowRight, ShieldAlert, Sparkles, Loader } from "lucide-react";
import { summarizeAtRiskPatients } from "@/ai/flows/summarize-at-risk-patients";
import type { SummarizeAtRiskPatientsOutput } from "@/ai/flows/summarize-at-risk-patients";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

export default function MyPatientsPage() {
  const router = useRouter();
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [myPatients, setMyPatients] = useState<Patient[]>([]);
  const [atRiskSummary, setAtRiskSummary] = useState<SummarizeAtRiskPatientsOutput | null>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("userRole") as UserRole;
    const id = localStorage.getItem("userId");

    setUserRole(role);
    setUserId(id);

    let filteredPatients: Patient[] = [];
    if (role === "guardian") {
      const emailParts = id?.split("@");
      const nameParts = emailParts?.[0].split(".");
      if (nameParts?.length === 2 && nameParts[0] === "guardian" && nameParts[1]) {
        const guardId = `guard${nameParts[1]}`;
        filteredPatients = allPatients.filter((p) => p.guardianId === guardId);
      }
    } else if (role === "doctor") {
      // For doctors, show all patients
      filteredPatients = allPatients;
    } else if (role === "patient") {
      router.push("/dashboard");
      return; // Early return to prevent further execution
    }

    setMyPatients(filteredPatients);

    // Fetch AI summary only if there are patients to analyze
    if (filteredPatients.length > 0) {
      const fetchSummary = async () => {
        setIsSummaryLoading(true);
        try {
          const patientDataForAI = filteredPatients.map((p) => ({
            id: p.id,
            name: p.name,
            age: p.age,
            gender: p.gender,
            healthStats: healthStats.filter((s) => s.patientId === p.id),
            medicalRecords: medicalRecords.filter((r) => r.patientId === p.id),
          }));

          const summary = await summarizeAtRiskPatients({
            patients: patientDataForAI,
            patientCount: patientDataForAI.length,
          });
          setAtRiskSummary(summary);
        } catch (error) {
          console.error("Failed to get AI summary:", error);
          setAtRiskSummary(null); // Set to null on error
        } finally {
          setIsSummaryLoading(false);
        }
      };
      fetchSummary();
    } else {
        setIsSummaryLoading(false);
    }
  }, [router]);

  const handlePatientSelect = (patient: Patient) => {
    localStorage.setItem("activePatient", patient.id);
    router.push(`/dashboard?patient=${patient.id}`);
  };

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    if (parts.length > 1) {
      return parts[0][0] + parts[1][0];
    }
    return name.substring(0, 2);
  };

  const AtRiskSummary = () => {
    if (isSummaryLoading) {
      return (
        <Card>
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI-Powered Summary
            </CardTitle>
            <CardDescription>
                Analyzing patient data to identify who needs attention...
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
             <div className="flex items-start space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </div>
             <div className="flex items-start space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    if (!atRiskSummary || atRiskSummary.atRiskPatients.length === 0) {
      return (
         <Alert>
            <Sparkles className="h-4 w-4" />
            <AlertTitle>All Clear!</AlertTitle>
            <AlertDescription>
                AI analysis completed. No patients currently show significant at-risk indicators.
            </AlertDescription>
        </Alert>
      );
    }

    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="h-6 w-6" />
            At-Risk Patients
          </CardTitle>
          <CardDescription>
            AI has identified the following patients who may need your immediate attention.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {atRiskSummary.atRiskPatients.map((p) => (
            <div key={p.patientId} className="flex items-center gap-4">
              <p className="text-sm font-medium text-muted-foreground">{p.name}:</p>
              <p className="text-sm flex-1">{p.summary}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
       {(userRole === 'doctor' || userRole === 'guardian') && myPatients.length > 0 && (
         <AtRiskSummary />
      )}

      <div>
        <h1 className="text-2xl font-bold font-headline">My Patients ({myPatients.length})</h1>
        <p className="text-muted-foreground">
          You are currently managing {myPatients.length} patients. Select one to view their detailed dashboard.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {myPatients.map((patient) => (
          <Card key={patient.id}>
            <CardHeader className="flex-row items-center gap-4 space-y-0">
              <Avatar className="h-12 w-12">
                <AvatarImage
                  src={patient.avatarUrl}
                  alt={patient.name}
                  data-ai-hint="person portrait"
                />
                <AvatarFallback>{getInitials(patient.name)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <CardTitle className="text-lg">{patient.name}</CardTitle>
                <CardDescription>
                  {patient.age} years old &bull; {patient.gender}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Click below to view the full health dashboard for {patient.name}.
              </p>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handlePatientSelect(patient)}
                className="w-full"
              >
                View Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
