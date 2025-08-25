
'use client';

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Shield, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";


export default function AccountPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState("Username");
  const [email, setEmail] = useState("user@example.com");

  const handleLogout = () => {
    localStorage.removeItem('user-session');
    router.refresh();
    window.location.href = '/';
  };

  const handleProfileSave = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const newUsername = formData.get('username') as string;
      const newEmail = formData.get('email') as string;
      
      setUsername(newUsername);
      setEmail(newEmail);
      
      toast({
          title: "Profile Updated",
          description: "Your profile information has been successfully saved.",
      });

      // Find the close button and click it to close the dialog
      // This is a bit of a workaround but necessary without complex state management
      document.getElementById('edit-profile-close')?.click();
  };

  const handlePasswordChange = (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      toast({
          title: "Password Changed",
          description: "Your password has been successfully updated.",
      });
      document.getElementById('change-password-close')?.click();
  };


  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
         <h1 className="font-headline text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl text-gradient-primary">
          My Account
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
          Manage your profile, view your balance, and see your transaction history.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Left Column */}
        <div className="md:col-span-1">
          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src="https://github.com/shadcn.png" data-ai-hint="avatar user" alt="@shadcn" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <CardTitle className="font-headline text-2xl">{username}</CardTitle>
              <CardDescription>{email}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline"><User className="mr-2"/> Edit Profile</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Edit Profile</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleProfileSave}>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="username">Username</Label>
                                    <Input id="username" name="username" defaultValue={username} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" defaultValue={email} />
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild><Button id="edit-profile-close" type="button" variant="ghost">Cancel</Button></DialogClose>
                                <Button type="submit">Save Changes</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline"><Shield className="mr-2"/> Change Password</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Change Password</DialogTitle>
                        </DialogHeader>
                         <form onSubmit={handlePasswordChange}>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="current-password">Current Password</Label>
                                    <Input id="current-password" type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="new-password">New Password</Label>
                                    <Input id="new-password" type="password" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                                    <Input id="confirm-password" type="password" />
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild><Button id="change-password-close" type="button" variant="ghost">Cancel</Button></DialogClose>
                                <Button type="submit">Update Password</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
                <Button variant="destructive" onClick={handleLogout}><LogOut className="mr-2"/> Logout</Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2">
            <Card className="mb-8 bg-card/80 backdrop-blur-lg">
                <CardHeader>
                    <CardTitle>Wallet Balance</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-headline text-5xl font-bold text-gradient-primary">PKR 0.00</p>
                    <div className="mt-4 flex gap-2">
                        <Button onClick={() => router.push('/deposit')}>Deposit</Button>
                        <Button onClick={() => router.push('/withdraw')} variant="secondary">Withdraw</Button>
                    </div>
                </CardContent>
            </Card>

          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
               <CardDescription>Your recent deposits and withdrawals.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <p className="text-muted-foreground text-center py-8">No transactions yet.</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
