
'use client';
import Link from "next/link";
import { Gamepad2, Landmark, CircleDollarSign, User, LogIn, UserPlus } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const mainNavItems = [
  { href: "/games", label: "Games", icon: Gamepad2 },
  { href: "/deposit", label: "Deposit", icon: Landmark },
  { href: "/withdraw",label: "Withdraw", icon: CircleDollarSign },
  { href: "/account", label: "Account", icon: User },
];

const authNavItems = [
    { href: "/auth/login", label: "Sign In", icon: LogIn },
    { href: "/auth/register", label: "Register", icon: UserPlus },
]

type MobileNavProps = {
    isLoggedIn: boolean;
}

export function MobileNav({ isLoggedIn }: MobileNavProps) {
  const pathname = usePathname();
  const navItems = isLoggedIn ? mainNavItems : authNavItems;

  if (!isLoggedIn && (pathname.startsWith('/auth/login') || pathname.startsWith('/auth/register'))) {
    return null; // Hide nav on login/register pages if not logged in
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/80 backdrop-blur-sm md:hidden">
        <div className="grid h-16 grid-cols-4">
            {navItems.map((item) => (
                <Link 
                    key={item.label}
                    href={item.href} 
                    className={cn(
                        "flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors",
                        pathname === item.href ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                    )}
                >
                    <item.icon className="h-6 w-6" />
                    <span>{item.label}</span>
                </Link>
            ))}
        </div>
    </nav>
  );
}
