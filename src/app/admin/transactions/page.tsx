
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Receipt, MessageSquare, X } from "lucide-react";
import { transactions as initialTransactions, Transaction } from "@/lib/transactions";
import { projects } from '@/lib/projects';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Logo } from '@/components/logo';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DatePicker } from '@/components/ui/datepicker';
import { useToast } from '@/hooks/use-toast';
import { FormItem } from '@/components/ui/form';

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState<Date | undefined>();
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [transactionForReason, setTransactionForReason] = useState<Transaction | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const { toast } = useToast();

  // Form state for new transaction
  const [transactionType, setTransactionType] = useState<'credit' | 'debit'>('credit');
  const [projectId, setProjectId] = useState('');
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');
  const [reason, setReason] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [mode, setMode] = useState('Manual');

  const filteredTransactions = transactions.filter(t => {
    const search = searchTerm.toLowerCase();
    const matchesSearchTerm = (
      t.project.toLowerCase().includes(search) ||
      t.details.toLowerCase().includes(search) || // donor name or expense details
      t.date.toLowerCase().includes(search) // full date, e.g., "September" or "September 11"
    );

    const matchesDate = filterDate
      ? new Date(t.date).toDateString() === filterDate.toDateString()
      : true;

    return matchesSearchTerm && matchesDate;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalCredit = transactions
    .filter(t => t.type === 'credit' && t.mode !== 'Refund')
    .reduce((sum, t) => sum + (t.credit || 0), 0);

  const totalDebit = transactions
    .filter(t => t.type === 'debit' || t.mode === 'Refund')
    .reduce((sum, t) => sum + (t.debit || 0), 0);

  const getModeVariant = (mode: Transaction['mode']) => {
    switch (mode) {
      case 'Online':
        return 'secondary';
      case 'Wallet':
        return 'outline';
      case 'Manual':
        return 'outline';
      case 'Refund':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const resetForm = () => {
    setTransactionType('credit');
    setProjectId('');
    setAmount('');
    setSource('');
    setReason('');
    setDate(new Date());
    setMode('Manual');
  };

  const handleSaveTransaction = () => {
    if (!projectId || !amount || !source || !date) {
      toast({
        title: 'Missing Fields',
        description: 'Please fill out all required fields.',
        variant: 'destructive',
      });
      return;
    }

    const selectedProject = projects.find(p => p.id === projectId);
    const newTransaction: Transaction = {
      id: (transactions.length + 1).toString(),
      date: date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      project: selectedProject?.title || 'Unknown Project',
      details: transactionType === 'credit' ? source : reason || 'Expense',
      mode: transactionType === 'credit' ? (mode as Transaction['mode']) : null,
      credit: transactionType === 'credit' ? parseFloat(amount) : null,
      debit: transactionType === 'debit' ? parseFloat(amount) : null,
      type: transactionType,
      reason: reason,
    };

    setTransactions(prev => [newTransaction, ...prev]);

    toast({
      title: 'Transaction Saved',
      description: 'The new transaction has been successfully recorded.',
    });

    setIsAddDialogOpen(false);
    resetForm();
  };

  return (
    <>
      <div className="py-12 md:py-16 px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-headline">
                      Transaction History
                  </h1>
                  <p className="text-muted-foreground">
                      A detailed history of all payments and project expenses.
                  </p>
              </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Add Transaction
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Add New Transaction</DialogTitle>
                            <DialogDescription>
                                Manually record a new payment or expense.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-6 py-4">
                            <div className="space-y-2">
                                <Label>Transaction Type</Label>
                                <RadioGroup defaultValue="credit" onValueChange={(val) => setTransactionType(val as 'credit' | 'debit')} value={transactionType} className="flex gap-4">
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <RadioGroupItem value="credit" id="credit" />
                                        <Label htmlFor="credit" className="font-normal">Credit (Income)</Label>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-y-0">
                                        <RadioGroupItem value="debit" id="debit" />
                                        <Label htmlFor="debit" className="font-normal">Debit (Expense)</Label>
                                    </FormItem>
                                </RadioGroup>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="project">Project</Label>
                                    <Select value={projectId} onValueChange={setProjectId}>
                                        <SelectTrigger id="project">
                                            <SelectValue placeholder="Select a project" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {projects.map(p => (
                                                <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="amount">Amount (₹)</Label>
                                    <Input id="amount" type="number" placeholder="100.00" value={amount} onChange={e => setAmount(e.target.value)} />
                                </div>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="source">{transactionType === 'credit' ? 'Source / Donor Name' : 'Expense Vendor'}</Label>
                                <Input id="source" placeholder="e.g., Jane Doe or Grant Corp" value={source} onChange={e => setSource(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reason">Reason (Optional)</Label>
                                <Textarea id="reason" placeholder="e.g., In memory of a loved one, for annual gala, etc." value={reason} onChange={e => setReason(e.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Date</Label>
                                    <DatePicker date={date} setDate={setDate} />
                                </div>
                                {transactionType === 'credit' && (
                                    <div className="space-y-2">
                                        <Label htmlFor="mode">Mode</Label>
                                        <Select value={mode} onValueChange={setMode}>
                                            <SelectTrigger id="mode">
                                                <SelectValue placeholder="Select mode" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Manual">Manual</SelectItem>
                                                <SelectItem value="Online">Online</SelectItem>
                                                <SelectItem value="Wallet">Wallet</SelectItem>
                                                <SelectItem value="Refund">Refund</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="attachment">Attachment (Optional)</Label>
                                <Input id="attachment" type="file" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button onClick={handleSaveTransaction}>Save Transaction</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
          </div>

          <div className="grid gap-6 mb-8 grid-cols-1 md:grid-cols-3 lg:grid-cols-5">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Credit</CardTitle>
                    <span className="text-muted-foreground font-bold">₹</span>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-green-600">₹{totalCredit.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">from all donations</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Debit</CardTitle>
                    <span className="text-muted-foreground font-bold">₹</span>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold text-red-600">₹{totalDebit.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">for project expenses</p>
                </CardContent>
            </Card>
          </div>

          <Card>
              <CardHeader>
                  <CardTitle>All Transactions</CardTitle>
                  <CardDescription>A complete record of every transaction, including donations and debits.</CardDescription>
                  <div className="pt-4 flex flex-col md:flex-row gap-4">
                      <Input 
                          placeholder="Search by project, donor, date..."
                          value={searchTerm}
                          onChange={e => setSearchTerm(e.target.value)}
                          className="max-w-sm"
                      />
                      <div className="flex gap-2 items-center">
                        <DatePicker date={filterDate} setDate={setFilterDate} className="w-full md:w-auto" />
                        {filterDate && (
                            <Button variant="ghost" size="icon" onClick={() => setFilterDate(undefined)}>
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                      </div>
                  </div>
              </CardHeader>
              <CardContent className="p-0">
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Date</TableHead>
                              <TableHead>Project</TableHead>
                              <TableHead>Details</TableHead>
                              <TableHead>Mode</TableHead>
                              <TableHead className="text-right">Credit</TableHead>
                              <TableHead className="text-right">Debit</TableHead>
                              <TableHead className="text-center">Actions</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {filteredTransactions.map((t) => (
                              <TableRow key={t.id}>
                                  <TableCell>{t.date}</TableCell>
                                  <TableCell className="font-medium">{t.project}</TableCell>
                                  <TableCell>
                                      <div className="flex items-center gap-1">
                                          {t.details}
                                          {t.reason && (
                                            <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => setTransactionForReason(t)}>
                                                <MessageSquare className="h-3 w-3 text-muted-foreground" />
                                            </Button>
                                          )}
                                      </div>
                                  </TableCell>
                                  <TableCell>
                                      {t.mode ? <Badge variant={getModeVariant(t.mode)}>{t.mode}</Badge> : '—'}
                                  </TableCell>
                                  <TableCell className={cn("text-right font-mono", t.credit && "text-green-600")}>
                                      {t.credit ? `₹${t.credit.toLocaleString()}` : '—'}
                                  </TableCell>
                                  <TableCell className={cn("text-right font-mono", t.debit && "text-red-600")}>
                                      {t.debit ? `₹${t.debit.toLocaleString()}` : '—'}
                                  </TableCell>
                                  <TableCell className="text-center">
                                      <Button variant="ghost" size="icon" onClick={() => setSelectedTransaction(t)} disabled={t.type === 'debit'}>
                                          <Receipt className="h-4 w-4" />
                                          <span className="sr-only">View Receipt</span>
                                      </Button>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </CardContent>
          </Card>
      </div>

      <Dialog open={!!selectedTransaction} onOpenChange={(isOpen) => !isOpen && setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader className="space-y-4">
                <div className="flex justify-between items-start">
                    <Logo />
                    <div className="text-right">
                        <DialogTitle className="text-2xl font-bold">RECEIPT</DialogTitle>
                        <p className="text-xs text-muted-foreground">#pay-{selectedTransaction?.id}</p>
                    </div>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                    <div>
                        <p className="text-muted-foreground">BILLED TO</p>
                        <p className="font-semibold">{selectedTransaction?.details}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-muted-foreground">DATE OF ISSUE</p>
                        <p className="font-semibold">{selectedTransaction?.date}</p>
                    </div>
                </div>
            </DialogHeader>

            <div className="py-4">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Donation For</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium">{selectedTransaction?.project}</TableCell>
                            <TableCell className="text-right font-mono">₹{selectedTransaction?.credit?.toLocaleString()}</TableCell>
                        </TableRow>
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TableCell colSpan={1} className="font-bold text-base">Total</TableCell>
                            <TableCell className="text-right font-bold font-mono text-base">₹{selectedTransaction?.credit?.toLocaleString()}</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
            
            <Separator />

            <div className="text-center text-sm text-muted-foreground py-2">
                <p className="font-semibold">Thank you for your generous donation!</p>
                <p>Bairuha Foundation - 123 Giving Lane, Hopeville, USA</p>
            </div>

            <DialogFooter className="sm:justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setSelectedTransaction(null)}>
                Close
                </Button>
                <Button type="button" onClick={handlePrint}>Print Receipt</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!transactionForReason} onOpenChange={(isOpen) => !isOpen && setTransactionForReason(null)}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle>Transaction Reason</DialogTitle>
            </DialogHeader>
            <div className="py-4 text-muted-foreground">
                <p>{transactionForReason?.reason || 'No reason provided.'}</p>
            </div>
            <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setTransactionForReason(null)}>
                    Close
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
