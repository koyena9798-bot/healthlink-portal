"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, LogOut, User as UserIcon, Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";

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
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal
} from "@/components/ui/dropdown-menu";
import { User, UserRole } from "@/lib/types";
import { patients, doctors, guardians } from "@/lib/data";

const generateUserProfiles = () => {
    const profiles: Record<string, User> = {};
  
    patients.forEach(p => {
        const email = `${p.name.split(' ').join('.').toLowerCase()}@example.com`;
        profiles[email] = {
            ...p,
            role: 'patient',
            email: email,
        };
    });

    doctors.forEach(d => {
        const email = `${d.name.split(' ').join('.').toLowerCase()}@example.com`;
        profiles[email] = {
            ...d,
            role: 'doctor',
            email: email,
        };
    });
    
    guardians.forEach(g => {
        const email = `${g.name.split(' ').join('.').toLowerCase()}@example.com`;
        profiles[email] = {
            ...g,
            role: 'guardian',
            email: email,
        };
    });
    
    // Add default test users for hints
    profiles['patient.1@example.com'] = {
        id: "pat1",
        name: "Patient 1",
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
         name: 'Guardian 1', 
         email: 'guardian.1@example.com', 
         avatarUrl: 'https://picsum.photos/seed/guard1/100/100', 
         role: 'guardian' 
    };

    return profiles;
}

const userProfiles = generateUserProfiles();

export function UserNav() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userId = localStorage.getItem("userId") as string;
    
    let userToSet = null;

    if (userId && userProfiles[userId]) {
        userToSet = userProfiles[userId];
    } 
    
    if (userToSet) {
        setUser(userToSet);
    } else {
      // Fallback to prevent staying on a page without a valid user
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    router.push("/");
  };
  
  if (!user) {
    return null;
  }
  
  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts[0][0] + parts[1][0];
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
           <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="ml-2">Toggle theme</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Light</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  <span>System</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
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
