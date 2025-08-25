
'use client';

import { useState } from 'react';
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
import { Banknote, Edit, CheckCircle, LoaderCircle } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';


type WithdrawStep = 'details' | 'request' | 'confirmation';

const withdrawalHistory: any[] = [];

export default function WithdrawPage() {
    const { toast } = useToast();
    const [step, setStep] = useState<WithdrawStep>('details');
    const [accountDetails, setAccountDetails] = useState({ platform: '', number: '', name: '' });
    const [isEditing, setIsEditing] = useState(true);
    const [amount, setAmount] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSaveDetails = () => {
        if (!accountDetails.platform || !accountDetails.number || !accountDetails.name) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please fill out all account details.',
            });
            return;
        }
        setIsEditing(false);
        setStep('request');
        toast({
            title: 'Details Saved',
            description: 'Your withdrawal details have been saved.',
        });
    };

    const handleWithdrawRequest = () => {
         if (parseFloat(amount) <= 0) {
            toast({
                variant: 'destructive',
                title: 'Invalid Amount',
                description: 'Please enter a valid amount to withdraw.',
            });
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep('confirmation');
        }, 1500);
    };
    
    const handleStartOver = () => {
        setStep('details');
        setAmount('');
        setIsEditing(true);
    }

    const renderContent = () => {
        if (step === 'confirmation') {
            return (
                <Card className="bg-card/80 backdrop-blur-lg text-center">
                    <CardContent className="p-6 sm:p-8">
                        <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
                        <CardTitle className="font-headline text-2xl">Withdrawal Requested</CardTitle>
                        <CardDescription className="mt-2 text-muted-foreground">
                            Your withdrawal request for <span className="font-bold">PKR {amount}</span> has been submitted for approval.
                        </CardDescription>
                        <Button onClick={handleStartOver} className="w-full mt-6">Make another Withdrawal</Button>
                    </CardContent>
                </Card>
            );
        }

        return (
            <Card className="bg-card/80 backdrop-blur-lg">
                <CardHeader>
                <CardTitle className="font-headline text-3xl text-gradient-primary">
                    Withdraw Winnings
                </CardTitle>
                <CardDescription>
                    {isEditing ? 'First, save your withdrawal account details.' : 'Request a withdrawal to your saved account.'}
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                
                {/* Account Details Section */}
                <div className={cn("space-y-4 p-4 border rounded-lg", isEditing ? 'border-primary' : 'border-border')}>
                    <div className="flex justify-between items-center">
                        <h3 className="font-semibold">Your Account</h3>
                        {!isEditing && (
                             <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Button>
                        )}
                    </div>
                    <RadioGroup 
                        onValueChange={(value) => setAccountDetails(prev => ({ ...prev, platform: value }))} 
                        value={accountDetails.platform}
                        className="grid grid-cols-2 gap-4"
                        disabled={!isEditing}
                    >
                        <div>
                            <RadioGroupItem value="easypaisa" id="easypaisa" className="peer sr-only" />
                            <Label htmlFor="easypaisa" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary h-14">
                                EasyPaisa
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="jazzcash" id="jazzcash" className="peer sr-only" />
                            <Label htmlFor="jazzcash" className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary h-14">
                                JazzCash
                            </Label>
                        </div>
                    </RadioGroup>
                    <div className="space-y-2">
                        <Label htmlFor="account-name">Account Holder Name</Label>
                        <Input id="account-name" value={accountDetails.name} onChange={e => setAccountDetails(prev => ({...prev, name: e.target.value}))} placeholder="e.g. Ali Khan" disabled={!isEditing} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="account-number">Account Number</Label>
                        <Input id="account-number" value={accountDetails.number} onChange={e => setAccountDetails(prev => ({...prev, number: e.target.value}))} type="text" placeholder="Your JazzCash / EasyPaisa Number" disabled={!isEditing} />
                    </div>
                     {isEditing && (
                        <Button onClick={handleSaveDetails} className="w-full">Save Details</Button>
                    )}
                </div>

                {/* Amount Section */}
                <div className={cn("space-y-2", isEditing && "opacity-50 pointer-events-none")}>
                    <Label htmlFor="amount">Amount (PKR)</Label>
                    <Input id="amount" type="number" placeholder="Enter amount to withdraw" value={amount} onChange={e => setAmount(e.target.value)} disabled={isEditing || isLoading} />
                </div>
                </CardContent>
                <CardFooter>
                <Button onClick={handleWithdrawRequest} className="w-full bg-gradient-primary font-bold text-primary-foreground" disabled={isEditing || isLoading}>
                    {isLoading && <LoaderCircle className="mr-2 animate-spin" />}
                    <Banknote className="mr-2 h-4 w-4" />
                    Request Withdrawal
                </Button>
                </CardFooter>
            </Card>
        )
    };

    return (
        <div className="container mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
            {renderContent()}

             <Card className="bg-card/80 backdrop-blur-lg mt-8">
                <CardHeader>
                <CardTitle>Withdrawal History</CardTitle>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Account</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {withdrawalHistory.length === 0 ? (
                        <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                            No withdrawal history.
                        </TableCell>
                        </TableRow>
                    ) : (
                        withdrawalHistory.map((w) => (
                        <TableRow key={w.id}>
                            <TableCell>{w.date}</TableCell>
                            <TableCell className="font-medium">PKR {w.amount.toFixed(2)}</TableCell>
                            <TableCell>{w.account}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={w.status === 'Approved' ? 'default' : w.status === 'Rejected' ? 'destructive' : 'outline'}
                                className={w.status === 'Approved' ? 'bg-green-500' : ''}
                                >
                                    {w.status}
                                </Badge>
                            </TableCell>
                        </TableRow>
                        ))
                    )}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
    );
}
