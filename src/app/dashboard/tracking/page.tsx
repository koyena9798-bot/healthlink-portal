"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { healthStats } from "@/lib/data";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HealthTrackingPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedDayStats, setSelectedDayStats] = useState(
    healthStats.find(
      (s) => new Date(s.date).toDateString() === new Date().toDateString()
    )
  );

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate) {
      const stats = healthStats.find(
        (s) => new Date(s.date).toDateString() === selectedDate.toDateString()
      );
      setSelectedDayStats(stats);
    } else {
      setSelectedDayStats(undefined);
    }
  };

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
                logged: healthStats.map((s) => new Date(s.date)),
              }}
              modifiersStyles={{
                logged: {
                  color: 'hsl(var(--primary))',
                  fontWeight: 'bold',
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
                ? "Viewing your log for this day."
                : "No data for this day. Fill below to add."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms</Label>
              <Textarea
                id="symptoms"
                placeholder="e.g., Headache, fatigue..."
                defaultValue={selectedDayStats?.symptoms}
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="medication"
                  defaultChecked={selectedDayStats?.medicationTaken}
                />
                <Label htmlFor="medication">
                  Took prescribed medication
                </Label>
              </div>
              {selectedDayStats?.bloodPressure && (
                 <div>
                    <Label>Blood Pressure</Label>
                    <div className="flex gap-2 mt-1">
                        <Badge variant="secondary">Systolic: {selectedDayStats.bloodPressure.systolic} mmHg</Badge>
                        <Badge variant="secondary">Diastolic: {selectedDayStats.bloodPressure.diastolic} mmHg</Badge>
                    </div>
                </div>
              )}
            </div>

            <Button className="w-full">
              {selectedDayStats ? "Update Log" : "Save Log"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
