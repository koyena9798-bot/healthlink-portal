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
import { patients as allPatients } from "@/lib/data";
import { Patient, UserRole } from "@/lib/types";
import { ArrowRight } from "lucide-react";

export default function MyPatientsPage() {
  const router = useRouter();
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [myPatients, setMyPatients] = useState<Patient[]>([]);

  useEffect(() => {
    const role = localStorage.getItem("userRole") as UserRole;
    const id = localStorage.getItem("userId");
    
    setUserRole(role);
    setUserId(id);

    if (role === 'guardian') {
        const emailParts = id?.split('@');
        const nameParts = emailParts?.[0].split('.');
        if (nameParts?.length === 2 && nameParts[0] === 'guardian' && nameParts[1]) {
            const guardId = `guard${nameParts[1]}`;
            const filteredPatients = allPatients.filter(p => p.guardianId === guardId);
            setMyPatients(filteredPatients);
        }
    } else if (role === 'doctor') {
      // For doctors, show all patients for now
      setMyPatients(allPatients);
    } else if (role === 'patient') {
        router.push('/dashboard');
    }
  }, [router]);

  const handlePatientSelect = (patient: Patient) => {
    localStorage.setItem("activePatient", patient.id);
    router.push(`/dashboard?patient=${patient.id}`);
  };

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts[0][0] + parts[1][0];
    }
    return name.substring(0, 2);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">My Patients</h1>
        <p className="text-muted-foreground">
          Select a patient to view their detailed dashboard.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {myPatients.map((patient) => (
          <Card key={patient.id}>
            <CardHeader className="flex-row items-center gap-4 space-y-0">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={patient.avatarUrl} alt={patient.name} data-ai-hint="person portrait"/>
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
              <Button onClick={() => handlePatientSelect(patient)} className="w-full">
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
