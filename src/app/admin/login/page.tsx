
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { handleLogin } from '../lib/actions';
import { KeyRound } from 'lucide-react';

export default function AdminLoginPage() {
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (formData: FormData) => {
    try {
      const result = await handleLogin(formData);
      if (result.success) {
        toast({ title: 'Success', description: 'Logged in successfully.' });
        router.push('/admin/dashboard');
      } else {
        setError(result.error || 'An unknown error occurred.');
        setShaking(true);
        setTimeout(() => setShaking(false), 500);
      }
    } catch (e) {
      setError('An unexpected error occurred.');
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className={cn("w-full max-w-sm", shaking && 'animate-shake')}>
        <form action={handleSubmit}>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">Admin Panel</CardTitle>
            <CardDescription>
              Enter the password to access the admin dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Admin Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              <KeyRound className="mr-2" />
              Unlock
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
