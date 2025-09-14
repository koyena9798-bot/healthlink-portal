"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  Users,
  CalendarCheck,
  CalendarDays,
} from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { UserRole } from "@/lib/types";
import { UserNav } from "./user-nav";
import { ChatAssistant } from "./chat-assistant";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { patients } from "@/lib/data";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/appointments", icon: CalendarDays, label: "Appointments" },
  { href: "/dashboard/history", icon: HeartPulse, label: "Medical History" },
  { href: "/dashboard/documents", icon: FileText, label: "Documents" },
  { href: "/dashboard/tracking", icon: CalendarCheck, label: "Health Tracking" },
];

const doctorGuardianNavItems = [
    { href: "/dashboard/my-patients", icon: Users, label: "My Patients" }
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<UserRole>(null);
  const [activePatient, setActivePatient] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole") as UserRole;
    if (storedRole) {
      setRole(storedRole);
    } else {
      router.push("/");
    }

    const storedPatient = localStorage.getItem("activePatient");
    if (storedPatient) {
      setActivePatient(storedPatient);
    } else {
      const defaultPatient = patients[0]?.id;
      if (defaultPatient) {
        setActivePatient(defaultPatient);
        localStorage.setItem("activePatient", defaultPatient);
      }
    }
  }, [router]);

  const handlePatientChange = (patientId: string) => {
    setActivePatient(patientId);
    localStorage.setItem("activePatient", patientId);
    // A full page reload is a simple way to ensure all components depending on activePatient are updated.
    // For a more optimized approach, you could use a global state management library.
    router.push(pathname + '?patient=' + patientId);
    router.refresh();
  };


  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("activePatient");
    router.push("/");
  };

  const PatientSelector = () => (
    <div className="p-2">
      <Select value={activePatient || ""} onValueChange={handlePatientChange}>
        <SelectTrigger className="h-9">
          <SelectValue placeholder="Select Patient" />
        </SelectTrigger>
        <SelectContent>
          {patients.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              <div className="flex items-center gap-2">
                <span>{p.name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-bold font-headline text-lg"
          >
            <Stethoscope className="h-6 w-6 text-primary" />
            <span>HealthLink</span>
          </Link>
        </SidebarHeader>
        {(role === "guardian" || role === "doctor") && <PatientSelector />}
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    className="justify-start"
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
             {(role === "guardian" || role === "doctor") && doctorGuardianNavItems.map((item) => (
                 <SidebarMenuItem key={item.href}>
                    <Link href={item.href} legacyBehavior passHref>
                        <SidebarMenuButton
                        isActive={pathname === item.href}
                        className="justify-start"
                        >
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                        </SidebarMenuButton>
                    </Link>
                 </SidebarMenuItem>
             ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-2">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <SidebarTrigger className="flex items-center gap-2" />
          <div className="flex items-center gap-4">
            <ChatAssistant />
            <ThemeToggle />
            <UserNav />
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
