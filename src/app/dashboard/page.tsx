"use client";

import {
  Activity,
  ArrowUpRight,
  CalendarClock,
  Droplets,
  HeartPulse,
} from "lucide-react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { appointments, healthStats, medicalRecords, patients } from "@/lib/data";
import { useEffect, useState } from "react";
import { HealthStat, Patient } from "@/lib/types";
import { usePathname, useSearchParams } from "next/navigation";

// Helper to generate dynamic trend data
const generateHealthTrendsData = (patientId: string) => {
    const data = [];
    // Use patientId to seed randomness for consistency
    const seed = patientId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) || 1;
    let lastSystolic = 115 + (seed % 15); // Start between 115-130
    let lastDiastolic = 75 + (seed % 10); // Start between 75-85

    for (let i = 20; i > 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        lastSystolic += Math.floor(Math.random() * 5) - 2; // Fluctuate by +/- 2
        lastDiastolic += Math.floor(Math.random() * 4) - 1.5; // Fluctuate by +/- 1.5
        
        // Clamp values to a more realistic medical range
        lastSystolic = Math.max(105, Math.min(135, lastSystolic));
        lastDiastolic = Math.max(70, Math.min(88, lastDiastolic));

        data.push({
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            systolic: Math.round(lastSystolic),
            diastolic: Math.round(lastDiastolic),
        });
    }
    return data;
};

const generateImprovementData = (patientId: string) => {
    const data = [];
    const seed = patientId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + 1 || 2;
    let lastMood = 6 + (seed % 2); // Start mood between 6-8
    let lastEnergy = 5 + (seed % 2); // Start energy between 5-7

    for (let i = 30; i > 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);

        lastMood += Math.random() * 1 - 0.5; // Fluctuate by +/- 0.5
        lastEnergy += Math.random() * 1.2 - 0.6; // Fluctuate by +/- 0.6
        
        // Clamp values to the 1-10 scale
        lastMood = Math.max(4, Math.min(9.5, lastMood));
        lastEnergy = Math.max(3, Math.min(9, lastEnergy));

        data.push({
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            mood: parseFloat(lastMood.toFixed(1)),
            energy: parseFloat(lastEnergy.toFixed(1)),
        });
    }
    return data;
};


export default function DashboardPage() {
  const searchParams = useSearchParams(); // Use searchParams to react to URL query changes
  const [activePatient, setActivePatient] = useState<Patient | null>(null);
  const [healthTrendsData, setHealthTrendsData] = useState<any[]>([]);
  const [dailyImprovementStats, setDailyImprovementStats] = useState<any[]>([]);
  const [latestHealthStats, setLatestHealthStats] = useState<HealthStat | null>(null);
  const [recentActivityCount, setRecentActivityCount] = useState(0);
  const [upcomingAppointments, setUpcomingAppointments] = useState<any[]>([]);
  const [nextAppointmentIn, setNextAppointmentIn] = useState<number | null>(null);

  useEffect(() => {
    // This effect now correctly depends on searchParams, which changes when the user selects a new patient.
    const storedPatientId = localStorage.getItem("activePatient") || patients[0]?.id;
    
    if (storedPatientId) {
      const patient = patients.find(p => p.id === storedPatientId);
      setActivePatient(patient || null);

      // Generate data based on the active patient
      setHealthTrendsData(generateHealthTrendsData(storedPatientId));
      setDailyImprovementStats(generateImprovementData(storedPatientId));

      const patientHealthStats = healthStats.filter(s => s.patientId === storedPatientId);
      const sortedStats = [...patientHealthStats].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      if (sortedStats.length > 0) {
        setLatestHealthStats(sortedStats[0]);
      } else {
        setLatestHealthStats(null);
      }
      
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      const patientMedicalRecords = medicalRecords.filter(r => r.patientId === storedPatientId);
      const recentRecords = patientMedicalRecords.filter(r => new Date(r.date) > oneWeekAgo);
      setRecentActivityCount(recentRecords.length);

      const patientAppointments = appointments.filter(a => a.patientId === storedPatientId);
      const futureAppointments = patientAppointments
        .map(a => ({...a, dateObj: new Date(a.date)}))
        .filter(a => a.dateObj > new Date())
        .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

      setUpcomingAppointments(futureAppointments);

      if (futureAppointments.length > 0) {
        const nextAppointmentDate = futureAppointments[0].dateObj;
        const today = new Date();
        const timeDiff = nextAppointmentDate.getTime() - today.getTime();
        const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        setNextAppointmentIn(dayDiff);
      } else {
        setNextAppointmentIn(null);
      }
    }
  }, [searchParams]);

  const bpChartConfig = {
    systolic: {
      label: "Systolic",
      color: "hsl(var(--primary))",
    },
    diastolic: {
      label: "Diastolic",
      color: "hsl(var(--accent))",
    },
  };

  const improvementChartConfig = {
    mood: {
      label: "Mood",
      color: "hsl(var(--chart-1))",
    },
    energy: {
      label: "Energy",
      color: "hsl(var(--chart-2))",
    },
  };

  const latestBloodPressure = latestHealthStats?.bloodPressure;
  
  const bpChange = latestHealthStats && activePatient ? -2 + (activePatient.id.split('').reduce((a,c) => a + c.charCodeAt(0), 0) % 5 - 2) : 0;

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Blood Pressure
            </CardTitle>
            <HeartPulse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {latestBloodPressure ? `${latestBloodPressure.systolic}/${latestBloodPressure.diastolic} mmHg` : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              {bpChange.toFixed(1)}% from last measurement
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Blood Glucose
            </CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {latestHealthStats?.bloodSugar ? `${latestHealthStats.bloodSugar} mg/dL` : 'N/A'}
            </div>
            <p className="text-xs text-muted-foreground">
              Last tested {latestHealthStats ? new Date(latestHealthStats.date).toLocaleDateString() : 'N/A'}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Appointments
            </CardTitle>
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
            <p className="text-xs text-muted-foreground">
              {nextAppointmentIn !== null ? `Next one in ${nextAppointmentIn} days` : "No upcoming appointments"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{recentActivityCount}</div>
            <p className="text-xs text-muted-foreground">
              New records this week
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Health Trends</CardTitle>
            <CardDescription>
              Blood pressure readings for {activePatient?.name || '...'} for the last 20 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={bpChartConfig} className="h-64 w-full">
              <ResponsiveContainer>
                <BarChart data={healthTrendsData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    interval={2}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                    domain={[60, 140]}
                  />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="systolic" fill="var(--color-systolic)" radius={4} />
                  <Bar dataKey="diastolic" fill="var(--color-diastolic)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>
                You have {upcomingAppointments.length} appointments scheduled.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/appointments">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingAppointments.slice(0, 3).map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <div className="font-medium">{appointment.doctor.name}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {appointment.doctor.specialty}
                      </div>
                    </TableCell>
                    <TableCell>
                        {new Date(appointment.date).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
       <Card>
          <CardHeader>
            <CardTitle>Daily Improvement Stats</CardTitle>
            <CardDescription>
              Mood and energy levels for {activePatient?.name || '...'} over the last month (1-10 scale).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={improvementChartConfig} className="h-64 w-full">
              <ResponsiveContainer>
                <LineChart
                  data={dailyImprovementStats}
                  margin={{
                    top: 5,
                    right: 20,
                    left: -10,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} interval={3} />
                  <YAxis tickLine={false} axisLine={false} tickMargin={10} domain={[0, 10]}/>
                  <Tooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="mood" stroke="var(--color-mood)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="energy" stroke="var(--color-energy)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
    </div>
  );
}
