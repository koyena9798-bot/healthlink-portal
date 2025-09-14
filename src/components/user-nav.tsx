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
import { User, UserRole } from "@/lib/types";
import { patients, doctors } from "@/lib/data";

const generateUserProfiles = () => {
    const profiles: Record<string, User> = {};
  
    // Add patients
    patients.forEach(p => {
        const email = `${p.name.split(' ').join('.').toLowerCase()}@example.com`;
        profiles[email] = {
            ...p,
            role: 'patient',
            email: email,
        };
    });

    // Add doctors
    doctors.forEach(d => {
        const email = `${d.name.split(' ').join('.').toLowerCase()}@example.com`;
        profiles[email] = {
            ...d,
            role: 'doctor',
            email: email,
        };
    });
    
    // Add guardian
    const guardianEmail = 'dana.scully@example.com';
    profiles[guardianEmail] = { id: 'guard1', name: 'Dana Scully', email: guardianEmail, avatarUrl: 'https://picsum.photos/seed/guard1/100/100', role: 'guardian' };
    
    // Add default test users
    profiles['test@test.com'] = profiles[`${patients[0].name.split(' ').join('.').toLowerCase()}@example.com`];
    profiles['alex.j@email.com'] = profiles[`${patients[0].name.split(' ').join('.').toLowerCase()}@example.com`];
    profiles['e.reed@clinic.com'] = profiles[`${doctors[0].name.split(' ').join('.').toLowerCase()}@example.com`];


    return profiles;
}

const userProfiles = generateUserProfiles();

export function UserNav() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const role = localStorage.getItem("userRole") as UserRole;
    const userId = localStorage.getItem("userId") as string;
    
    let userToSet = null;

    if (userId && userProfiles[userId]) {
        userToSet = userProfiles[userId];
    } else if (role && !userId) {
      // Fallback for previous login method
      if (role === 'patient') userToSet = userProfiles[`${patients[0].name.split(' ').join('.').toLowerCase()}@example.com`];
      if (role === 'doctor') userToSet = userProfiles[`${doctors[0].name.split(' ').join('.').toLowerCase()}@example.com`];
      if (role === 'guardian') userToSet = userProfiles['dana.scully@example.com'];
    }
    
    if (userToSet) {
        setUser(userToSet);
    } else {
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
    return name.split(' ').map(n => n[0]).join('');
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
