"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, LogOut, User as UserIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Patient, Doctor, Guardian } from "@/lib/types";
import { patients, doctors, guardians } from "@/lib/data";

const generateUserProfiles = () => {
    const profiles: Record<string, User> = {};
  
    patients.forEach(p => {
        if (!p.name) return;
        const email = `patient.${p.id.replace('pat', '')}@example.com`;
        profiles[email] = {
            ...p,
            role: 'patient',
            email: email,
        };
    });

    doctors.forEach(d => {
        if (!d.name) return;
        const email = `dr.${d.name.split(' ')[1].toLowerCase()}.${d.name.split(' ')[2].toLowerCase()}@example.com`;
        profiles[email] = {
            ...d,
            role: 'doctor',
            email: email,
        };
    });
    
    guardians.forEach(g => {
        if (!g.name) return;
        const email = `guardian.${g.id.replace('guard', '')}@example.com`;
        profiles[email] = {
            ...g,
            role: 'guardian',
            email: email,
        };
    });
    
    profiles['patient.1@example.com'] = {
        id: "pat1",
        name: "James Smith",
        age: 45,
        gender: "Male",
        avatarUrl: "https://picsum.photos/seed/pat1/100/100",
        role: "patient",
        email: "patient.1@example.com",
        guardianId: 'guard1',
    };
    profiles['dr.evelyn.reed@example.com'] = {
        id: "doc1",
        name: "Dr. Evelyn Reed",
        specialty: "Cardiologist",
        avatarUrl: "https://picsum.photos/seed/doc1/100/100",
        role: "doctor",
        email: "dr.evelyn.reed@example.com",
    };
    profiles['guardian.1@example.com'] = {
         id: 'guard1', 
         name: 'Mary Johnson', 
         email: 'guardian.1@example.com', 
         avatarUrl: 'https://picsum.photos/seed/guard1/100/100', 
         role: 'guardian' 
    };

    return profiles;
}

const userProfiles = generateUserProfiles();

export function UserNav() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId") as string;
    
    if (userId && userProfiles[userId]) {
        setUser(userProfiles[userId]);
    } else {
      // If no valid user ID is found, redirect to login page.
      router.push('/');
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("activePatient");
    router.push("/");
  };
  
  if (isLoading || !user) {
    // Show a skeleton or null while loading or if user is not found
    return null;
  }
  
  const getInitials = (name?: string) => {
    if (!name) return "";
    const parts = name.split(' ');
    if (parts.length > 1) {
        return (parts[0][0] || '') + (parts[1][0] || '');
    }
    return name.substring(0, 2);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person portrait" />
            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard className="mr-2 h-4 w-4" />
            <span>Billing</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
