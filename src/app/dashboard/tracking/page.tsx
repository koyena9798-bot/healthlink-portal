"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { healthStats as initialHealthStats } from "@/lib/data";
import { HealthStat } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

export default function HealthTrackingPage() {
  const { toast } = useToast();
  const [stats, setStats] = useState<HealthStat[]>(initialHealthStats);
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const [symptoms, setSymptoms] = useState("");
  const [medicationTaken, setMedicationTaken] = useState(false);
  const [notes, setNotes] = useState("");
  const [systolic, setSystolic] = useState<number | string>("");
  const [diastolic, setDiastolic] = useState<number | string>("");
  const [temperature, setTemperature] = useState<number | string>("");
  const [bloodSugar, setBloodSugar] = useState<number | string>("");


  const selectedDayStats = stats.find(
    (s) => new Date(s.date).toDateString() === (date || new Date()).toDateString()
  );

  const updateFormForDate = (selectedDate: Date | undefined) => {
    if (!selectedDate) return;

    const statsForDay = stats.find(
      (s) => new Date(s.date).toDateString() === selectedDate.toDateString()
    );

    setSymptoms(statsForDay?.symptoms || "");
    setMedicationTaken(statsForDay?.medicationTaken || false);
    setNotes(statsForDay?.notes || "");
    setSystolic(statsForDay?.bloodPressure?.systolic || "");
    setDiastolic(statsForDay?.bloodPressure?.diastolic || "");
    setTemperature(statsForDay?.temperature || "");
    setBloodSugar(statsForDay?.bloodSugar || "");
  };

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    updateFormForDate(selectedDate);
  };
  
  useEffect(() => {
    updateFormForDate(date);
  }, [date, stats]);

  const handleSaveLog = () => {
    if (!date) return;
    
    // In a real app, you'd get the patientId from the logged-in user session
    const currentPatientId = "pat1";

    const newStat: HealthStat = {
      date: date.toISOString().split("T")[0],
      patientId: currentPatientId, 
      symptoms,
      medicationTaken,
      notes,
      bloodPressure: 
        (systolic && diastolic) 
        ? { systolic: Number(systolic), diastolic: Number(diastolic) }
        : undefined,
      temperature: temperature ? Number(temperature) : undefined,
      bloodSugar: bloodSugar ? Number(bloodSugar) : undefined,
    };

    const existingIndex = stats.findIndex(
      (s) => new Date(s.date).toDateString() === date.toDateString() && s.patientId === currentPatientId
    );

    let updatedStats;
    if (existingIndex > -1) {
      // Update existing
      updatedStats = [...stats];
      updatedStats[existingIndex] = newStat;
    } else {
      // Add new
      updatedStats = [...stats, newStat];
    }
    
    setStats(updatedStats);
    
    toast({
      title: "Log Saved",
      description: `Your health log for ${date.toLocaleDateString()} has been saved.`,
    });
  };
  
  const loggedDates = stats.map(s => new Date(s.date));

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Health Log</CardTitle>
            <CardDescription>
              Select a day to view or log your health information.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateSelect}
              className="rounded-md border"
              modifiers={{
                logged: loggedDates,
              }}
              modifiersStyles={{
                logged: {
                  color: "hsl(var(--primary))",
                  fontWeight: "bold",
                },
              }}
            />
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>
              Log for {date ? date.toLocaleDateString() : "..."}
            </CardTitle>
            <CardDescription>
              {selectedDayStats
                ? "Viewing or updating your log."
                : "No data for this day. Fill below to add."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms</Label>
              <Textarea
                id="symptoms"
                placeholder="e.g., Headache, fatigue..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="temperature" className="text-sm font-medium">Temperature (°F)</Label>
                    <Input id="temperature" type="number" placeholder="98.6" value={temperature} onChange={e => setTemperature(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="bloodSugar" className="text-sm font-medium">Blood Sugar (mg/dL)</Label>
                    <Input id="bloodSugar" type="number" placeholder="100" value={bloodSugar} onChange={e => setBloodSugar(e.target.value)} />
                </div>
            </div>

            <div className="space-y-3">
              <Label>Blood Pressure</Label>
              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                    <Label htmlFor="systolic" className="text-xs text-muted-foreground">Systolic</Label>
                    <Input id="systolic" type="number" placeholder="120" value={systolic} onChange={e => setSystolic(e.target.value)} />
                </div>
                <div className="flex-1 space-y-2">
                    <Label htmlFor="diastolic" className="text-xs text-muted-foreground">Diastolic</Label>
                    <Input id="diastolic" type="number" placeholder="80" value={diastolic} onChange={e => setDiastolic(e.target.value)} />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="medication"
                checked={medicationTaken}
                onCheckedChange={(checked) => setMedicationTaken(!!checked)}
              />
              <Label htmlFor="medication" className="font-medium">
                Took prescribed medication
              </Label>
            </div>
           
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add any notes for yourself, your doctor, or guardian..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <Button onClick={handleSaveLog} className="w-full">
              {selectedDayStats ? "Update Log" : "Save Log"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
