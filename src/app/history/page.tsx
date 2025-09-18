
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ContributionGraph } from '@/components/contribution-graph';
import { format, subMonths, addMonths, isSameMonth, endOfMonth } from 'date-fns';
import { getMockDonations, type Donation } from '@/lib/donations';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Undo2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function HistoryPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [totalDonated, setTotalDonated] = useState(0);
  const [dailyData, setDailyData] = useState<{ date: number; amount: number }[]>([]);
  const [currentMonthName, setCurrentMonthName] = useState('');
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);
  const [refundReason, setRefundReason] = useState('');
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date());


  useEffect(() => {
    // This effect runs only on the client, where localStorage is available.
    try {
      const storedDonations = localStorage.getItem('donationHistory');
      let donationsToProcess: Donation[] = [];
      
      if (storedDonations && JSON.parse(storedDonations).length > 0) {
        donationsToProcess = JSON.parse(storedDonations);
      } else {
        // If localStorage is empty, seed it with mock data for demo purposes.
        donationsToProcess = getMockDonations();
        localStorage.setItem('donationHistory', JSON.stringify(donationsToProcess));
      }

      // Sort by most recent
      const sortedDonations = donationsToProcess.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setDonations(sortedDonations);
      
      const total = sortedDonations.reduce((sum, donation) => sum + donation.amount, 0);
      setTotalDonated(total);
    } catch (error) {
        console.error("Failed to parse donation history from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (donations.length === 0) return;

    setCurrentMonthName(format(selectedDate, 'MMMM yyyy'));

    const donationsThisMonth = donations.filter(donation => {
        const donationDate = new Date(donation.date);
        return donationDate.getMonth() === selectedDate.getMonth() && donationDate.getFullYear() === selectedDate.getFullYear();
    });

    const dailyTotals = donationsThisMonth.reduce((acc: Record<number, number>, donation) => {
        const day = new Date(donation.date).getDate();
        acc[day] = (acc[day] || 0) + donation.amount;
        return acc;
    }, {});

    const cumulativeData: { date: number; amount: number }[] = [];

    const now = new Date();
    const lastDayOfMonth = isSameMonth(selectedDate, now) ? now.getDate() : endOfMonth(selectedDate).getDate();

    let cumulativeAmount = 0;
    for (let i = 1; i <= lastDayOfMonth; i++) {
        if (dailyTotals[i]) {
            cumulativeAmount += dailyTotals[i];
        }
        cumulativeData.push({
            date: i,
            amount: cumulativeAmount,
        });
    }
    
    setDailyData(cumulativeData);
  }, [donations, selectedDate]);


  const handleRefundSubmit = () => {
    if (!refundReason.trim()) {
      toast({
        title: 'Reason Required',
        description: 'Please provide a reason for the refund request.',
        variant: 'destructive',
      });
      return;
    }
    
    // In a real app, you'd call an API here.
    console.log(`Refund requested for donation ID: ${selectedDonation?.id} with reason: ${refundReason}`);
    
    toast({
      title: 'Refund Request Submitted',
      description: `Your request for the donation to "${selectedDonation?.projectName}" has been submitted for review.`,
    });

    setSelectedDonation(null);
    setRefundReason('');
  };

  const handlePreviousMonth = () => {
    setSelectedDate(current => subMonths(current, 1));
  };

  const handleNextMonth = () => {
    setSelectedDate(current => addMonths(current, 1));
  };

  const isNextMonthDisabled = isSameMonth(selectedDate, new Date());

  return (
    <>
      <div className="container py-12 md:py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl">
            Donation History
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Review your past contributions and track your impact.
          </p>
        </div>

        <div className="grid gap-6 mb-12 md:grid-cols-2">
          <Card>
              <CardHeader>
                  <CardTitle className="text-xl">Total Contributed</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-4xl font-bold">₹{totalDonated.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                  <p className="text-xs text-muted-foreground mt-1">Across all your donations</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader>
                  <CardTitle className="text-xl">Total Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-4xl font-bold">{donations.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">Number of donations made</p>
              </CardContent>
          </Card>
        </div>

        <Card className="mb-12">
          <CardHeader>
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <CardTitle>Monthly Donation Progress</CardTitle>
                    <CardDescription>{currentMonthName}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={handlePreviousMonth}>
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Previous month</span>
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleNextMonth} disabled={isNextMonthDisabled}>
                        <ChevronRight className="h-4 w-4" />
                        <span className="sr-only">Next month</span>
                    </Button>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[700px]">
              <ContributionGraph data={dailyData} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Donations</CardTitle>
            <CardDescription>A complete record of your past donations stored on this device.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {donations.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Date</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead className="w-[120px]">Type</TableHead>
                    <TableHead className="text-right w-[120px]">Amount</TableHead>
                    <TableHead className="text-right w-[120px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id}>
                      <TableCell className="font-medium">{new Date(donation.date).toLocaleDateString()}</TableCell>
                      <TableCell>{donation.projectName}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">{donation.frequency.replace('-', ' ')}</Badge>
                      </TableCell>
                      <TableCell className="text-right">₹{donation.amount.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedDonation(donation)}
                        >
                          <Undo2 className="h-4 w-4 mr-1" />
                          Refund
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-16 px-6 border-2 border-dashed rounded-lg m-6">
                  <h3 className="text-xl font-semibold">No Donations Yet</h3>
                  <p className="text-muted-foreground mt-2 mb-4">It looks like you haven't made any donations.</p>
                  <Button asChild>
                      <Link href="/donate">Make Your First Donation</Link>
                  </Button>
              </div>
            )}
          </CardContent>
          {donations.length > 0 && (
              <CardFooter className="pt-6">
                  <p className="text-sm text-muted-foreground">Thank you for your continued support!</p>
              </CardFooter>
          )}
        </Card>
      </div>

      <Dialog open={!!selectedDonation} onOpenChange={(isOpen) => {
        if (!isOpen) {
          setSelectedDonation(null);
          setRefundReason('');
        }
      }}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Request a Refund</DialogTitle>
            <DialogDescription>
              Submit a request to refund your donation of <span className="font-semibold">₹{selectedDonation?.amount.toFixed(2)}</span> to <span className="font-semibold">"{selectedDonation?.projectName}"</span>. Please provide a reason below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="refund-reason">Reason for Refund</Label>
              <Textarea
                id="refund-reason"
                placeholder="e.g., Accidental donation, changed my mind, etc."
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setSelectedDonation(null)}>
              Cancel
            </Button>
            <Button type="button" onClick={handleRefundSubmit}>
              Submit Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
