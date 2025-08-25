
'use client';

import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { WalletChip } from "@/components/shared/wallet-chip";
import { ThemeToggle } from "../shared/theme-toggle";
import { MobileNav } from "./mobile-nav";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

const navItems = [
  { href: "/games", label: "Games" },
  { href: "/deposit", label: "Deposit" },
  { href: "/withdraw", label: "Withdraw" },
  { href: "/account", label: "Account" },
];

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This check now only runs on the client-side
    const userSession = localStorage.getItem('user-session');
    setIsLoggedIn(!!userSession);
    setIsLoading(false);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm md:hidden">
      <div className="container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8">
        <div className="mr-4 flex">
          <Link href="/" aria-label="Home page">
            <Logo />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2 sm:space-x-4">
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-10 w-10 rounded-full" />
            </div>
          ) : isLoggedIn ? (
            <WalletChip />
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost">
                <Link href="/auth/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/auth/register">Register</Link>
              </Button>
            </div>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
