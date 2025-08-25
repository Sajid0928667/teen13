
'use client'

import { usePathname } from 'next/navigation';
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileNav } from './mobile-nav';
import { useEffect, useState } from 'react';

type Props = {
  children: React.ReactNode;
};

export function SiteLayout({ children }: Props) {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This check now only runs on the client-side
    const userSession = localStorage.getItem('user-session');
    setIsLoggedIn(!!userSession);
    setIsLoading(false);
  }, [pathname]); // Re-check on path change


  // Don't show header/footer on admin routes
  if (pathname.startsWith('/admin')) {
    return <>{children}</>;
  }
  
  // Conditionally show MobileNav
  const showMobileNav = !isLoading && pathname !== '/';

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-16 md:pb-0">{children}</main>
      {showMobileNav && <MobileNav isLoggedIn={isLoggedIn} />}
      <Footer />
    </div>
  );
}
