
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
import { Check, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const withdrawals: any[] = [];

export default function PendingWithdrawalsPage() {
  const { toast } = useToast();

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    toast({
      title: `Withdrawal ${action === 'approve' ? 'Approved' : 'Rejected'}`,
      description: `Withdrawal ID ${id} has been processed.`,
    })
    // API call to update status
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Pending Withdrawals</h1>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Amount (PKR)</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Account Details</TableHead>
              <TableHead>Requested At</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {withdrawals.length === 0 ? (
               <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No pending withdrawals.
                </TableCell>
              </TableRow>
            ) : (
                withdrawals.map((item) => (
                <TableRow key={item.id}>
                    <TableCell>{item.user}</TableCell>
                    <TableCell className="font-medium">{item.amount.toLocaleString()}</TableCell>
                    <TableCell>{item.platform}</TableCell>
                    <TableCell>{item.details}</TableCell>
                    <TableCell>{item.requestedAt}</TableCell>
                    <TableCell><Badge variant="outline">{item.status}</Badge></TableCell>
                    <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-green-500 hover:text-green-600" onClick={() => handleAction(item.id, 'approve')}>
                        <Check className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => handleAction(item.id, 'reject')}>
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
