
'use server';

import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupLabel } from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Gem, Banknote, Landmark, LogOut } from 'lucide-react';
import { Logo } from "@/components/shared/logo";
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE_NAME } from "./lib/cookies";
import Link from "next/link";


export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {

  async function handleLogout() {
    'use server';
    cookies().delete(ADMIN_COOKIE_NAME);
    redirect('/admin/login');
  }
  
  const cookieStore = cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME);
  const isLoggedIn = session?.value === 'true';

  // If not logged in, we render the children (the login page) without the sidebar.
  if (!isLoggedIn) {
     return <>{children}</>;
  }

  // If logged in, we show the full admin layout with the sidebar.
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo />
            <SidebarTrigger />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href="/admin/dashboard" passHref>
                  <SidebarMenuButton tooltip="Dashboard">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/admin/deposits" passHref>
                  <SidebarMenuButton tooltip="Deposits">
                    <Landmark />
                    <span>Pending Deposits</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                 <Link href="/admin/withdrawals" passHref>
                    <SidebarMenuButton tooltip="Withdrawals">
                      <Banknote />
                      <span>Pending Withdrawals</span>
                    </SidebarMenuButton>
                  </Link>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <Link href="/admin/users" passHref>
                  <SidebarMenuButton tooltip="User Control">
                    <Users />
                    <span>User Control</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/admin/game-control" passHref>
                  <SidebarMenuButton tooltip="Game Control">
                    <Gem />
                    <span>Game Control</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
         <SidebarHeader>
            <form action={handleLogout}>
              <SidebarMenuButton type="submit" className="w-full">
                  <LogOut />
                  <span>Logout</span>
              </SidebarMenuButton>
            </form>
        </SidebarHeader>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 md:p-8">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
