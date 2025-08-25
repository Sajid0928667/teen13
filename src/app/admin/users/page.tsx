
'use client'

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, Search, Wallet } from "lucide-react"

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
  DrawerFooter,
  DrawerClose
} from "@/components/ui/drawer"
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

// Mock data for demonstration
const initialUsers = [
  { id: 1, name: 'Sajid Khan', email: 'sajid.khan@example.com', balance: 1500.50, lastActive: '2 hours ago' },
  { id: 2, name: 'Aisha Ahmed', email: 'aisha.ahmed@example.com', balance: 750.00, lastActive: '5 minutes ago' },
  { id: 3, name: 'Imran Ali', email: 'imran.ali@example.com', balance: 3200.75, lastActive: '1 day ago' },
  { id: 4, name: 'Fatima Raza', email: 'fatima.raza@example.com', balance: 0.00, lastActive: '3 days ago' },
];

const mockTransactions = [
  { id: 1, type: 'Deposit', amount: 1000.00, date: '2024-07-28' },
  { id: 2, type: 'Withdrawal', amount: -500.00, date: '2024-07-27' },
  { id: 3, type: 'Game Win (Dice)', amount: 50.50, date: '2024-07-27' },
  { id: 4, type: 'Game Loss (Crash)', amount: -20.00, date: '2024-07-26' },
];


export default function UsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [editingBalance, setEditingBalance] = useState<number | null>(null);

  const handleBalanceUpdate = (userId: number) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, balance: editingBalance ?? user.balance } : user
    ));
    toast({
      title: 'Balance Updated',
      description: `User's balance has been successfully updated to PKR ${editingBalance?.toFixed(2)}.`,
    });
    setEditingBalance(null);
  };
  
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">User Control</h1>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search by name or email..."
          className="pl-10"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Balance (PKR)</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No users found.
                    </TableCell>
                </TableRow>
            ) : (
                filteredUsers.map((user) => (
                <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.balance.toFixed(2)}</TableCell>
                    <TableCell>{user.lastActive}</TableCell>
                    <TableCell className="text-right">
                    <Drawer>
                        <DrawerTrigger asChild>
                           <Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button>
                        </DrawerTrigger>
                        <DrawerContent>
                        <div className="mx-auto w-full max-w-2xl">
                            <DrawerHeader>
                            <DrawerTitle>{user.name}'s Details</DrawerTitle>
                            <DrawerDescription>{user.email}</DrawerDescription>
                            </DrawerHeader>
                            <div className="p-4 space-y-6">
                                <div>
                                    <h3 className="font-semibold mb-2 flex items-center gap-2"><Wallet /> Balance Control</h3>
                                    <div className="flex items-end gap-2 p-4 border rounded-lg bg-muted/50">
                                      <div className='flex-grow space-y-1'>
                                        <Label htmlFor="balance">Current Balance (PKR)</Label>
                                        <Input 
                                          id="balance"
                                          type="number"
                                          defaultValue={user.balance.toFixed(2)}
                                          onChange={(e) => setEditingBalance(parseFloat(e.target.value))}
                                        />
                                      </div>
                                      <Button onClick={() => handleBalanceUpdate(user.id)}>Save Balance</Button>
                                    </div>
                                </div>
                                <Separator />
                                <div>
                                    <h3 className="font-semibold mb-2">Recent Transactions</h3>
                                    {mockTransactions.length === 0 ? (
                                        <p className="text-sm text-muted-foreground">No transactions to display.</p>
                                    ) : (
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                <TableHead>Type</TableHead>
                                                <TableHead>Amount</TableHead>
                                                <TableHead>Date</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {mockTransactions.map(tx => (
                                                    <TableRow key={tx.id}>
                                                        <TableCell>{tx.type}</TableCell>
                                                        <TableCell className={tx.amount > 0 ? 'text-green-500' : 'text-red-500'}>{tx.amount.toFixed(2)}</TableCell>
                                                        <TableCell>{tx.date}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    )}
                                </div>
                            </div>
                            <DrawerFooter>
                            <DrawerClose asChild>
                                <Button variant="outline">Close</Button>
                            </DrawerClose>
                            </DrawerFooter>
                        </div>
                        </DrawerContent>
                    </Drawer>
                    </TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
