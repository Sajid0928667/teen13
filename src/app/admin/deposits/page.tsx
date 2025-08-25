
'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, Eye } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


const deposits: any[] = [];

export default function PendingDepositsPage() {
  const { toast } = useToast();

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    toast({
      title: `Deposit ${action === 'approve' ? 'Approved' : 'Rejected'}`,
      description: `Deposit ID ${id} has been processed.`,
    })
    // Here you would typically call an API to update the status
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Pending Deposits</h1>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Amount (PKR)</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Screenshot</TableHead>
              <TableHead>Submitted At</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deposits.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No pending deposits.
                </TableCell>
              </TableRow>
            ) : (
              deposits.map((deposit) => (
                <TableRow key={deposit.id}>
                  <TableCell>{deposit.user}</TableCell>
                  <TableCell className="font-medium">{deposit.amount.toLocaleString()}</TableCell>
                  <TableCell>{deposit.method}</TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                         <Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Deposit Screenshot</DialogTitle>
                        </DialogHeader>
                        <div className="relative aspect-square w-full">
                          <Image src={`https://placehold.co/400x400.png`} data-ai-hint={deposit.hint} alt="Screenshot" fill className="object-contain" />
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                  <TableCell>{deposit.submittedAt}</TableCell>
                  <TableCell><Badge variant="outline">{deposit.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-green-500 hover:text-green-600" onClick={() => handleAction(deposit.id, 'approve')}>
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => handleAction(deposit.id, 'reject')}>
                      <X className="h-4 w-4" />
                    </Button>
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
