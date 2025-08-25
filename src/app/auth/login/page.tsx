
'use client';

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Simulate a successful login
      localStorage.setItem('user-session', JSON.stringify({ email: 'user@example.com' }));
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
      setIsLoading(false);
      router.push('/games');
       // Force a refresh of the page to update the header state
      router.refresh();
      // A full reload might be necessary if router.refresh() is not enough
      window.location.href = '/games';
    }, 1500);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <Card className="bg-card/80 backdrop-blur-lg">
          <form onSubmit={handleSubmit}>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl">Sign In</CardTitle>
              <CardDescription>
                Welcome back! Enter your credentials to access your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required disabled={isLoading}/>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full bg-gradient-primary font-bold text-primary-foreground" disabled={isLoading}>
                {isLoading && <LoaderCircle className="mr-2 animate-spin" />}
                Sign In
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href="/auth/register"
                  className="font-medium text-primary hover:underline"
                >
                  Register here
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
