"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Stethoscope } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserRole } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<string>("");
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!role || !identity || !password) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Please fill in all fields to sign in.",
      });
      return;
    }
    // In a real app, you'd validate credentials here.
    // For this prototype, we'll just store the selected role.
    localStorage.setItem("userRole", role);
    localStorage.setItem("userId", identity); // Store identifier for user lookup
    router.push("/dashboard");
  };

  const handleHintClick = (testRole: UserRole, userId?: string) => {
    if (!testRole) return;
    
    const testEmail = userId ? `${userId.split(' ').join('.').toLowerCase()}@example.com` : 'test@test.com';
    const testPassword = 'password';

    setIdentity(testEmail);
    setPassword(testPassword);
    setRole(testRole);
    
    // Use a timeout to allow state to update before logging in
    setTimeout(() => {
        localStorage.setItem("userRole", testRole);
        localStorage.setItem("userId", testEmail);
        router.push("/dashboard");
    }, 100);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Stethoscope className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl font-bold font-headline">
            HealthLink Portal
          </CardTitle>
          <CardDescription>
            Your centralized health information hub. <br />
            <div className="text-xs mt-2">
                For testing, click to log in as a:
                <span className="cursor-pointer text-primary underline ml-1" onClick={() => handleHintClick('patient', 'Alex Johnson')}>Patient</span>,
                <span className="cursor-pointer text-primary underline ml-1" onClick={() => handleHintClick('guardian', 'Dana Scully')}>Guardian</span>,
                <span className="cursor-pointer text-primary underline ml-1" onClick={() => handleHintClick('doctor', 'Dr. Evelyn Reed')}>Doctor</span>.
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identity">Email or Phone Number</Label>
              <Input
                id="identity"
                placeholder="john.doe@example.com"
                value={identity}
                onChange={(e) => setIdentity(e.target.value)}
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select onValueChange={setRole} value={role}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient">Patient</SelectItem>
                  <SelectItem value="guardian">Guardian</SelectItem>
                  <SelectItem value="doctor">Doctor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleLogin} className="w-full">
              Sign In
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
