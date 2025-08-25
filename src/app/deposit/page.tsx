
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Copy, Upload, LoaderCircle, CheckCircle } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type DepositStep = 'amount' | 'payment' | 'confirmation';

const depositHistory: any[] = [
    // Mock data can be added here
];

export default function DepositPage() {
  const { toast } = useToast();
  const [step, setStep] = useState<DepositStep>('amount');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleProceed = () => {
    if (parseFloat(amount) > 0 && paymentMethod) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep('payment');
      }, 1000);
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid Input',
        description: 'Please enter a valid amount and select a payment method.',
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('03130306344');
    toast({
      title: 'Copied to Clipboard',
      description: 'The account number has been copied.',
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileName(event.target.files[0].name);
    }
  };

  const handleSubmit = () => {
    if (!fileName) {
       toast({
        variant: 'destructive',
        title: 'Screenshot Required',
        description: 'Please upload a payment screenshot.',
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
    setStep('amount');
    setAmount('');
    setPaymentMethod('');
    setFileName('');
  }

  const renderStep = () => {
    switch (step) {
      case 'amount':
        return (
          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-gradient-primary">
                Deposit Funds
              </CardTitle>
              <CardDescription>
                Add funds to your account to start playing.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (PKR)</Label>
                <Input id="amount" type="number" placeholder="Enter amount" value={amount} onChange={e => setAmount(e.target.value)}/>
              </div>
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <RadioGroup onValueChange={setPaymentMethod} value={paymentMethod} className="grid grid-cols-2 gap-4">
                   <div>
                     <RadioGroupItem value="easypaisa" id="easypaisa" className="peer sr-only" />
                     <Label htmlFor="easypaisa" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary h-14">
                        EasyPaisa
                     </Label>
                   </div>
                   <div>
                     <RadioGroupItem value="jazzcash" id="jazzcash" className="peer sr-only" />
                     <Label htmlFor="jazzcash" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary h-14">
                        JazzCash
                     </Label>
                   </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleProceed} className="w-full bg-gradient-primary font-bold text-primary-foreground" disabled={isLoading}>
                 {isLoading && <LoaderCircle className="mr-2 animate-spin" />}
                <CreditCard className="mr-2 h-4 w-4" />
                Proceed to Deposit
              </Button>
            </CardFooter>
          </Card>
        );
      case 'payment':
        return (
          <Card className="bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle>Complete Your Payment</CardTitle>
              <CardDescription>
                Please send PKR {amount} to the account below.
                <br/>
                <span className='font-bold'>برائے مہربانی نیچے دیے گئے اکاؤنٹ پر {amount} بھیجیں۔</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
                <div className="p-4 rounded-lg bg-muted border">
                    <p className="text-sm text-muted-foreground">Account Number / اکاؤنٹ نمبر</p>
                    <p className="text-2xl font-bold font-mono">03130306344</p>
                    <p className="text-sm font-semibold">{paymentMethod === 'easypaisa' ? 'EasyPaisa' : 'JazzCash'}</p>
                    <Button onClick={handleCopy} size="sm" variant="ghost" className="mt-2"><Copy className="mr-2 h-4 w-4" /> Copy Number</Button>
                </div>
                 <div className="space-y-2 text-left">
                    <Label>Upload Payment Screenshot</Label>
                    <div className="flex items-center gap-2">
                        <Input id="screenshot" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                        <Label htmlFor="screenshot" className="flex-grow items-center gap-2 cursor-pointer rounded-md border border-dashed p-2 text-center text-sm text-muted-foreground hover:bg-muted">
                           <Upload className="mx-auto mb-1 h-5 w-5"/>
                           {fileName || 'Click to upload screenshot'}
                        </Label>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button onClick={handleSubmit} className="w-full bg-gradient-primary font-bold text-primary-foreground" disabled={isLoading}>
                 {isLoading && <LoaderCircle className="mr-2 animate-spin" />}
                Submit
              </Button>
               <Button onClick={() => setStep('amount')} className="w-full" variant="ghost">
                Back
              </Button>
            </CardFooter>
          </Card>
        );
        case 'confirmation':
        return (
          <Card className="bg-card/80 backdrop-blur-lg text-center">
            <CardContent className="p-6 sm:p-8">
              <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
              <CardTitle className="font-headline text-2xl">Deposit Submitted</CardTitle>
              <CardDescription className="mt-2 text-muted-foreground">
                Your deposit request for <span className="font-bold">PKR {amount}</span> has been received. It will be processed and reflected in your account within 5-10 minutes.
              </CardDescription>
              <Button onClick={handleStartOver} className="w-full mt-6">Make another Deposit</Button>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      {renderStep()}
      
      <Card className="bg-card/80 backdrop-blur-lg mt-8">
        <CardHeader>
          <CardTitle>Deposit History</CardTitle>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {depositHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No deposit history.
                  </TableCell>
                </TableRow>
              ) : (
                depositHistory.map((deposit) => (
                  <TableRow key={deposit.id}>
                    <TableCell>{deposit.date}</TableCell>
                    <TableCell className="font-medium">PKR {deposit.amount.toFixed(2)}</TableCell>
                    <TableCell>{deposit.method}</TableCell>
                    <TableCell className="text-right">
                        <Badge variant={deposit.status === 'Approved' ? 'default' : deposit.status === 'Rejected' ? 'destructive' : 'outline'}
                          className={deposit.status === 'Approved' ? 'bg-green-500' : ''}
                        >
                            {deposit.status}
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
