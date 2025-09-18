'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { projects } from "@/lib/projects";
import { getMockDonations, type Donation } from "@/lib/donations";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AccountPage() {
  const [userName, setUserName] = useState<string | null>(null);
  const [contributionHistory, setContributionHistory] = useState<Donation[]>([]);
  const [monthlyAmount, setMonthlyAmount] = useState<string>("50.00");
  const [selectedProjectId, setSelectedProjectId] = useState<string>("malabar-orphan-care");
  const [expiry, setExpiry] = useState<string>("12/26");
  const { toast } = useToast();
  const [selectedSubscription, setSelectedSubscription] = useState<Donation | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [autopaySettings, setAutopaySettings] = useState<Record<string, boolean>>({});
  const [reminderSettings, setReminderSettings] = useState<Record<string, boolean>>({});
  const [selectedAutopaySubId, setSelectedAutopaySubId] = useState<string | null>(null);
  const [selectedReminderSubId, setSelectedReminderSubId] = useState<string | null>(null);

  useEffect(() => {
    // This effect runs only on the client, where localStorage is available.
    setUserName(localStorage.getItem('userName'));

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
        setContributionHistory(sortedDonations);
    } catch (error) {
        console.error("Failed to parse donation history from localStorage", error);
    }
  }, []);
  
  const handleUpdateContribution = () => {
    const amount = Number(monthlyAmount);
    if (isNaN(amount) || amount <= 0) {
        toast({
            title: "Invalid Amount",
            description: "Please enter a valid contribution amount.",
            variant: "destructive",
        });
        return;
    }

    const project = projects.find(p => p.id === selectedProjectId);
    const newDonation: Donation = {
      id: new Date().toISOString() + Math.random(),
      amount: amount,
      frequency: 'monthly',
      projectId: selectedProjectId,
      projectName: project ? project.title : 'All Projects',
      date: new Date().toISOString(),
      expiryDate: expiry,
    };

    try {
        const storedDonations = localStorage.getItem('donationHistory');
        const donations = storedDonations ? JSON.parse(storedDonations) : [];
        donations.push(newDonation);
        localStorage.setItem('donationHistory', JSON.stringify(donations));

        const updatedHistory = [...contributionHistory, newDonation].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setContributionHistory(updatedHistory);

        toast({
            title: "Contribution Updated",
            description: `Your monthly contribution of ₹${amount.toFixed(2)} to "${newDonation.projectName}" has been recorded.`,
        });

    } catch (error) {
        console.error("Could not save donation to local storage", error);
        toast({
            title: "Error Saving Contribution",
            description: "There was a problem saving your contribution history.",
            variant: "destructive",
        });
    }
  };

  const handleCancelSubscription = () => {
    if (!cancelReason.trim()) {
      toast({
        title: "Reason Required",
        description: "Please provide a reason for cancelling the subscription.",
        variant: "destructive",
      });
      return;
    }

    // In a real app, you would make an API call to cancel the subscription
    // and potentially remove it from the history or mark it as cancelled.
    console.log(`Cancellation requested for subscription to "${selectedSubscription?.projectName}" with reason: ${cancelReason}`);
    
    // For this prototype, we will just show a toast.
    toast({
      title: "Subscription Cancellation Requested",
      description: `Your request to cancel the monthly contribution to "${selectedSubscription?.projectName}" has been submitted.`,
    });

    setSelectedSubscription(null);
    setCancelReason('');
  };

  const isExpired = (expiryDateStr?: string): boolean => {
    if (!expiryDateStr) return true;
    const [month, year] = expiryDateStr.split('/').map(Number);
    if (isNaN(month) || isNaN(year)) return true;
  
    // The expiry date is valid through the end of the given month.
    // So, we check against the first day of the *next* month.
    const expiryDate = new Date(2000 + year, month, 1);
    const now = new Date();
  
    return now >= expiryDate;
  };

  const latestMonthlySubscriptions = Object.values(
    contributionHistory
        .filter(d => d.frequency === 'monthly')
        .reduce((acc, donation) => {
            if (!acc[donation.projectId] || new Date(donation.date) > new Date(acc[donation.projectId].date)) {
                acc[donation.projectId] = donation;
            }
            return acc;
        }, {} as Record<string, Donation>)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const activeMonthlySubscriptions = latestMonthlySubscriptions.filter(sub => !isExpired(sub.expiryDate));

  const selectedAutopaySub = activeMonthlySubscriptions.find(s => s.id === selectedAutopaySubId);
  const selectedReminderSub = activeMonthlySubscriptions.find(s => s.id === selectedReminderSubId);


  return (
    <>
      <div className="container py-12 md:py-20">
          <div className="text-center mb-12">
              <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl">
              {userName ? `${userName}'s Account` : 'Manage Your Account'}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
              Update your monthly contributions, payment settings, and view your impact.
              </p>
          </div>

          <Tabs defaultValue="history" className="w-full max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                  <TabsTrigger value="history">History</TabsTrigger>
                  <TabsTrigger value="contribution">Contribution</TabsTrigger>
                  <TabsTrigger value="autopay">Auto-Pay</TabsTrigger>
                  <TabsTrigger value="reminders">Reminders</TabsTrigger>
                  <TabsTrigger value="password">Password</TabsTrigger>
              </TabsList>
              
              <TabsContent value="history" className="mt-6">
                  <Card>
                      <CardHeader>
                          <CardTitle>Your Subscriptions</CardTitle>
                          <CardDescription>
                              Manage your active and expired monthly subscriptions here.
                          </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0">
                          {latestMonthlySubscriptions.length > 0 ? (
                              <Table>
                                  <TableHeader>
                                      <TableRow>
                                          <TableHead>Project</TableHead>
                                          <TableHead>Amount</TableHead>
                                          <TableHead>Next Payment</TableHead>
                                          <TableHead>Status</TableHead>
                                          <TableHead>Expiry</TableHead>
                                          <TableHead className="text-right">Actions</TableHead>
                                      </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                      {latestMonthlySubscriptions.map((donation) => {
                                          const nextPaymentDate = new Date(donation.date);
                                          nextPaymentDate.setMonth(nextPaymentDate.getMonth() + 1);
                                          const expired = isExpired(donation.expiryDate);

                                          return (
                                              <TableRow key={donation.id} className={cn(expired && "text-muted-foreground")}>
                                                  <TableCell className="font-medium">{donation.projectName}</TableCell>
                                                  <TableCell>₹{donation.amount.toFixed(2)}/mo</TableCell>
                                                  <TableCell>{expired ? 'N/A' : nextPaymentDate.toLocaleDateString()}</TableCell>
                                                  <TableCell>
                                                      <Badge variant={expired ? "outline" : "secondary"}>
                                                        {expired ? 'Expired' : 'Active'}
                                                      </Badge>
                                                  </TableCell>
                                                  <TableCell>{donation.expiryDate || 'N/A'}</TableCell>
                                                  <TableCell className="text-right">
                                                      <Button
                                                          variant="ghost"
                                                          size="sm"
                                                          onClick={() => setSelectedSubscription(donation)}
                                                          className="text-destructive hover:text-destructive"
                                                          disabled={expired}
                                                      >
                                                          <Trash2 className="h-4 w-4 mr-1" />
                                                          Delete
                                                      </Button>
                                                  </TableCell>
                                              </TableRow>
                                          );
                                      })}
                                  </TableBody>
                              </Table>
                          ) : (
                              <div className="text-center p-10 text-muted-foreground">
                                  You have no monthly contributions.
                              </div>
                          )}
                      </CardContent>
                  </Card>
              </TabsContent>

              <TabsContent value="contribution" className="mt-6">
                  <Card>
                      <CardHeader>
                          <CardTitle>Offer an Amount</CardTitle>
                          <CardDescription>
                              Set or update your monthly contribution amount. Your support makes a difference every month.
                          </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                  <Label htmlFor="amount">Monthly Amount (₹)</Label>
                                  <Input 
                                      id="amount" 
                                      value={monthlyAmount}
                                      onChange={(e) => setMonthlyAmount(e.target.value)}
                                      type="number"
                                  />
                              </div>
                              <div className="space-y-2">
                                  <Label htmlFor="expiry-date">Expiry Date (MM/YY)</Label>
                                  <Input
                                      id="expiry-date"
                                      value={expiry}
                                      onChange={(e) => setExpiry(e.target.value)}
                                      placeholder="MM/YY"
                                  />
                              </div>
                          </div>
                          <div className="space-y-2">
                              <Label htmlFor="project">Project</Label>
                              <Select 
                                  value={selectedProjectId}
                                  onValueChange={setSelectedProjectId}
                              >
                                  <SelectTrigger id="project">
                                      <SelectValue placeholder="Select a project to support" />
                                  </SelectTrigger>
                                  <SelectContent>
                                      {projects.map((project) => (
                                          <SelectItem key={project.id} value={project.id}>
                                              {project.title}
                                          </SelectItem>
                                      ))}
                                  </SelectContent>
                              </Select>
                          </div>
                      </CardContent>
                      <CardFooter>
                          <Button onClick={handleUpdateContribution}>Update Contribution</Button>
                      </CardFooter>
                  </Card>
              </TabsContent>

              <TabsContent value="autopay" className="mt-6">
                  <Card>
                      <CardHeader>
                          <CardTitle>Auto-Pay Settings</CardTitle>
                          <CardDescription>
                              Select a subscription to manage its automatic monthly payment.
                          </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {activeMonthlySubscriptions.length > 0 ? (
                          <>
                            <div className="space-y-2">
                              <Label htmlFor="autopay-project-select">Select Subscription</Label>
                              <Select
                                  onValueChange={(value) => setSelectedAutopaySubId(value === 'none' ? null : value)}
                                  value={selectedAutopaySubId ?? 'none'}
                              >
                                  <SelectTrigger id="autopay-project-select">
                                      <SelectValue placeholder="Choose a subscription..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                      <SelectItem value="none" disabled>Choose a subscription...</SelectItem>
                                      {activeMonthlySubscriptions.map((subscription) => (
                                          <SelectItem key={subscription.id} value={subscription.id}>
                                              {subscription.projectName} - ₹{subscription.amount.toFixed(2)}/mo
                                          </SelectItem>
                                      ))}
                                  </SelectContent>
                              </Select>
                            </div>

                            {selectedAutopaySub && (
                                <div className="flex items-center space-x-4 rounded-md border p-4">
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            Auto-pay for {selectedAutopaySub.projectName}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            ₹{selectedAutopaySub.amount.toFixed(2)} per month. Payment via Visa ending in 1234.
                                        </p>
                                    </div>
                                    <Switch
                                        checked={autopaySettings[selectedAutopaySub.id] ?? true}
                                        onCheckedChange={(checked) => {
                                            setAutopaySettings(prev => ({ ...prev, [selectedAutopaySub.id as string]: checked }));
                                            toast({
                                                title: `Auto-pay for ${selectedAutopaySub.projectName} ${checked ? 'enabled' : 'disabled'}.`
                                            });
                                        }}
                                        aria-label={`Toggle auto-pay for ${selectedAutopaySub.projectName}`}
                                    />
                                </div>
                            )}
                          </>
                        ) : (
                          <div className="text-center p-10 text-muted-foreground">
                              You have no active monthly subscriptions to manage.
                          </div>
                        )}
                      </CardContent>
                      <CardFooter>
                          <Button onClick={() => toast({ title: "Settings Saved", description: "Your auto-pay preferences have been updated." })}>Save Settings</Button>
                      </CardFooter>
                  </Card>
              </TabsContent>

              <TabsContent value="reminders" className="mt-6">
                  <Card>
                      <CardHeader>
                          <CardTitle>Payment Reminders</CardTitle>
                          <CardDescription>
                            Select a subscription to manage its payment reminders.
                          </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                          {activeMonthlySubscriptions.length > 0 ? (
                            <>
                              <div className="space-y-2">
                                <Label htmlFor="reminder-project-select">Select Subscription</Label>
                                <Select
                                  onValueChange={(value) => setSelectedReminderSubId(value === 'none' ? null : value)}
                                  value={selectedReminderSubId ?? 'none'}
                                >
                                  <SelectTrigger id="reminder-project-select">
                                    <SelectValue placeholder="Choose a subscription..." />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="none" disabled>Choose a subscription...</SelectItem>
                                    {activeMonthlySubscriptions.map((subscription) => (
                                      <SelectItem key={subscription.id} value={subscription.id}>
                                        {subscription.projectName} - ₹{subscription.amount.toFixed(2)}/mo
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              {selectedReminderSub && (
                                <div className="flex items-center space-x-4 rounded-md border p-4">
                                  <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">
                                      Email Reminders for {selectedReminderSub.projectName}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      We'll email you 3 days before your ₹{selectedReminderSub.amount.toFixed(2)} payment.
                                    </p>
                                  </div>
                                  <Switch
                                    checked={reminderSettings[selectedReminderSub.id] ?? true}
                                    onCheckedChange={(checked) => {
                                        setReminderSettings(prev => ({ ...prev, [selectedReminderSub.id as string]: checked }));
                                        toast({
                                            title: `Reminders for ${selectedReminderSub.projectName} ${checked ? 'enabled' : 'disabled'}.`
                                        });
                                    }}
                                    aria-label={`Toggle reminders for ${selectedReminderSub.projectName}`}
                                  />
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="text-center p-10 text-muted-foreground">
                              You have no active monthly subscriptions to manage.
                            </div>
                          )}
                      </CardContent>
                      <CardFooter>
                          <Button onClick={() => toast({ title: "Preferences Saved", description: "Your reminder preferences have been updated." })}>Save Preferences</Button>
                      </CardFooter>
                  </Card>
              </TabsContent>

              <TabsContent value="password" className="mt-6">
                  <Card>
                      <CardHeader>
                          <CardTitle>Change Password</CardTitle>
                          <CardDescription>
                            Update your account password here. For security, you will be logged out after changing your password.
                          </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                          <div className="space-y-2">
                              <Label htmlFor="current-password">Current Password</Label>
                              <Input id="current-password" type="password" placeholder="••••••••" />
                          </div>
                          <div className="space-y-2">
                              <Label htmlFor="new-password">New Password</Label>
                              <Input id="new-password" type="password" placeholder="••••••••" />
                          </div>
                          <div className="space-y-2">
                              <Label htmlFor="confirm-password">Confirm New Password</Label>
                              <Input id="confirm-password" type="password" placeholder="••••••••" />
                          </div>
                      </CardContent>
                      <CardFooter>
                          <Button onClick={() => toast({ title: "Password Updated", description: "Your password has been changed successfully." })}>
                            Update Password
                          </Button>
                      </CardFooter>
                  </Card>
              </TabsContent>
          </Tabs>
      </div>

      <Dialog open={!!selectedSubscription} onOpenChange={(isOpen) => {
        if (!isOpen) {
          setSelectedSubscription(null);
          setCancelReason('');
        }
      }}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Cancel Subscription</DialogTitle>
            <DialogDescription>
              You are about to cancel your monthly subscription of <span className="font-semibold">₹{selectedSubscription?.amount.toFixed(2)}</span> to <span className="font-semibold">"{selectedSubscription?.projectName}"</span>. Please provide a reason below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="cancel-reason">Reason for Cancellation</Label>
              <Textarea
                id="cancel-reason"
                placeholder="e.g., Financial reasons, supporting a different project, etc."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setSelectedSubscription(null)}>
              Keep Subscription
            </Button>
            <Button type="button" onClick={handleCancelSubscription}>
              Submit Cancellation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
