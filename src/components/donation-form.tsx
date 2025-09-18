
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect, useMemo } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects } from "@/lib/projects";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Donation } from "@/lib/donations";
import { Skeleton } from "./ui/skeleton";
import { cn } from "@/lib/utils";

const presetAmounts = [25, 50, 100, 250];

const staffMembers = [
  { id: 'admin-user', name: 'Admin User' },
  { id: 'priya-nair', name: 'Priya Nair' },
  { id: 'rajesh-kumar', name: 'Rajesh Kumar' },
  { id: 'anu-thomas', name: 'Anu Thomas' },
];

export function DonationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25);

  const [isClient, setIsClient] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [isGuest, setIsGuest] = useState(true);
  const [referrer, setReferrer] = useState('');

  useEffect(() => {
    // This effect ensures this code runs only on the client.
    setIsClient(true);
    // A user is a guest if they are not logged in.
    const loggedInStatus = localStorage.getItem('isLoggedIn') === 'true';
    setIsGuest(!loggedInStatus);
    if (loggedInStatus) {
      setUserName(localStorage.getItem('userName'));
    }
  }, []);

  const donationSchema = useMemo(() => {
    const baseSchema = {
      amount: z.coerce.number().min(1, { message: 'Donation must be at least ₹1.' }),
      customAmount: z.string().optional(),
      projectId: z.string().optional(),
      donationReason: z.string().optional(),
      paymentMethod: z.enum(['upi', 'razorpay', 'stripe'], {
        required_error: "You need to select a payment method.",
      }),
      upiId: z.string().optional(),
      referrer: z.string().optional(),
      otherReferrer: z.string().optional(),
    };

    const guestSchema = z.object({
        ...baseSchema,
        frequency: z.literal('one-time'),
        fullName: z.string().min(1, { message: 'Full name is required.' }),
        email: z.string().email({ message: 'A valid email is required.' }),
        phone: z.string().min(1, { message: 'A valid phone number is required.' }),
    });
    
    const userSchema = z.object({
        ...baseSchema,
        frequency: z.enum(['one-time', 'monthly']),
        expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'Expiry date must be in MM/YY format.' }).optional().or(z.literal('')),
    });
    
    const schemaToUse = isGuest ? guestSchema : userSchema;

    return schemaToUse.superRefine((data, ctx) => {
        if ((data as any).frequency === 'monthly' && !(data as any).expiryDate) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Expiry date is required for monthly pledges.', path: ['expiryDate'] });
        }
        if (data.paymentMethod === 'upi') {
          if (!data.upiId) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Please enter your UPI ID.',
              path: ['upiId'],
            });
          } else if (!/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(data.upiId)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Please enter a valid UPI ID (e.g., yourname@bank).',
              path: ['upiId'],
            });
          }
        }
    });
  }, [isGuest]);


  const form = useForm<z.infer<typeof donationSchema>>({
    resolver: zodResolver(donationSchema),
    // Use a key to re-mount the form when the user type changes, ensuring correct defaults and validation
    key: isGuest ? 'guest' : 'user', 
    defaultValues: {
      frequency: "one-time",
      amount: 25,
      projectId: searchParams.get("projectId") || "any",
      donationReason: "",
      paymentMethod: undefined,
      customAmount: "",
      referrer: "",
      otherReferrer: "",
      upiId: "",
      ...(isGuest 
        ? { fullName: "", email: "", phone: "" } 
        : { expiryDate: "" }),
    },
  });

  const frequency = form.watch("frequency");
  const projectId = form.watch("projectId");
  const selectedReferrer = form.watch("referrer");
  const paymentMethod = form.watch("paymentMethod");

  const selectedProject = projects.find(p => p.id === projectId) || projects.find(p => p.id === 'mukkam-muslim-orphanage');
  const donationReasons = selectedProject?.donationReasons;

  function onSubmit(values: z.infer<typeof donationSchema>) {
    const donorName = isGuest ? (values as any).fullName : (userName || 'Anonymous');

    const project = projects.find(p => p.id === values.projectId);
    const projectName = project ? project.title : 'All Projects';

    const newDonation: Donation = {
      id: new Date().toISOString() + Math.random(), // simple unique id
      amount: values.amount,
      frequency: values.frequency,
      projectId: values.projectId || 'any',
      projectName: projectName,
      date: new Date().toISOString(),
      expiryDate: values.frequency === 'monthly' ? (values as any).expiryDate : undefined,
    };

    try {
        const storedDonations = localStorage.getItem('donationHistory');
        const donations = storedDonations ? JSON.parse(storedDonations) : [];
        donations.push(newDonation);
        localStorage.setItem('donationHistory', JSON.stringify(donations));
    } catch (error) {
        console.error("Could not save donation to local storage", error);
        toast({
            title: "Could not save history",
            description: "Your donation was processed, but we couldn't save it to your local history.",
            variant: "destructive"
        })
    }
    
    toast({
        title: "Thank You!",
        description: `Your donation of ₹${Number(values.amount).toFixed(2)} has been recorded.`,
    });

    const params = new URLSearchParams({
        name: donorName || "Anonymous",
        amount: values.amount.toString(),
        frequency: values.frequency,
        paymentMethod: values.paymentMethod || 'upi',
    });
    if (values.projectId && values.projectId !== 'any') {
        params.set('projectId', values.projectId);
    }
    router.push(`/donate/success?${params.toString()}`);
  }

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    form.setValue("amount", amount);
    form.setValue("customAmount", "");
    form.clearErrors("amount");
  };
  
  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedAmount(null);
    form.setValue("customAmount", e.target.value);
    form.setValue("amount", Number(e.target.value) || 0);
  };

  if (!isClient) {
    return (
        <Card className="w-full">
            <CardHeader>
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-8">
                <Skeleton className="h-10 w-full" />
                <div className="space-y-4">
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
                 <div className="space-y-4">
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
                <Skeleton className="h-12 w-full" />
            </CardContent>
        </Card>
    )
  }


  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your Donation</CardTitle>
        <CardDescription>
          Choose your contribution type and amount.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {isGuest ? (
              <div className="text-center p-3 rounded-md bg-muted text-muted-foreground font-medium">
                One-Time Donation
              </div>
            ) : (
              <Tabs defaultValue="one-time" className="w-full" onValueChange={(value) => form.setValue("frequency", value as "one-time" | "monthly")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="one-time">One-time</TabsTrigger>
                  <TabsTrigger value="monthly">Monthly Pledge</TabsTrigger>
                </TabsList>
              </Tabs>
            )}
            
            {isGuest && (
              <div className="space-y-4 rounded-lg border p-4">
                  <h3 className="text-lg font-semibold">Your Information</h3>
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                            <Input placeholder="m@example.com" type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                            <Input placeholder="+1 (555) 555-5555" type="tel" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              </div>
            )}

            <FormItem>
              <FormLabel>Select Amount</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                  {presetAmounts.map((amount) => (
                    <Button key={amount} type="button" variant={selectedAmount === amount ? "default" : "outline"} onClick={() => handleAmountClick(amount)}>
                      ₹{amount}
                    </Button>
                  ))}
                </div>
                <FormField
                  control={form.control}
                  name="customAmount"
                  render={({ field }) => (
                    <FormItem className="mt-4">
                      <FormControl>
                        <Input {...field} placeholder="Or enter a custom amount" type="number" onChange={handleCustomAmountChange} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              <FormMessage>{form.formState.errors.amount?.message}</FormMessage>
            </FormItem>

            <FormField
              control={form.control}
              name="projectId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Designate my donation (optional)</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Support all projects" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="any">Support all projects</SelectItem>
                      {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {donationReasons && donationReasons.length > 0 && (
              <FormField
                control={form.control}
                name="donationReason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reason for donating (optional)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a reason" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {donationReasons.map((reason) => (
                          <SelectItem key={reason} value={reason}>{reason}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            
            <div className="space-y-4">
              <FormField
                  control={form.control}
                  name="referrer"
                  render={({ field }) => (
                  <FormItem>
                      <FormLabel>Referred by (Optional)</FormLabel>
                      <Select onValueChange={(value) => {
                          field.onChange(value);
                          setReferrer(value);
                      }} defaultValue={field.value}>
                      <FormControl>
                          <SelectTrigger>
                              <SelectValue placeholder="Select a staff member" />
                          </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                          {staffMembers.map(staff => <SelectItem key={staff.id} value={staff.name}>{staff.name}</SelectItem>)}
                          <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                      </Select>
                      <FormMessage />
                  </FormItem>
                  )}
              />
              {selectedReferrer === 'other' && (
                  <FormField
                      control={form.control}
                      name="otherReferrer"
                      render={({ field }) => (
                      <FormItem>
                          <FormLabel>Please specify</FormLabel>
                          <FormControl>
                          <Input placeholder="Enter referrer's name" {...field} />
                          </FormControl>
                          <FormMessage />
                      </FormItem>
                      )}
                  />
              )}
            </div>


            {frequency === 'monthly' && !isGuest && (
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expiry Date (MM/YY)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="MM/YY" />
                    </FormControl>
                    <FormDescription>
                      Your monthly pledge will be active until this date.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <div className="space-y-4 rounded-lg border p-4">
                <h3 className="text-lg font-semibold">Payment Method</h3>
                 <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                    <FormItem className="space-y-3">
                        <FormControl>
                          <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col gap-2"
                          >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                      <RadioGroupItem value="upi" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                      UPI
                                  </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                      <RadioGroupItem value="razorpay" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                      Razorpay
                                  </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                  <FormControl>
                                      <RadioGroupItem value="stripe" />
                                  </FormControl>
                                  <FormLabel className="font-normal">
                                      Stripe
                                  </FormLabel>
                              </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <div
                  className={cn(
                    "space-y-2 pt-2 transition-all duration-300 ease-in-out",
                    paymentMethod === 'upi'
                      ? "opacity-100 max-h-40"
                      : "opacity-0 max-h-0 overflow-hidden"
                  )}
                >
                  <FormField
                      control={form.control}
                      name="upiId"
                      render={({ field }) => (
                          <FormItem>
                              <FormLabel>Your UPI ID</FormLabel>
                              <FormControl>
                                  <Input placeholder="yourname@bank" {...field} />
                              </FormControl>
                              <FormMessage />
                          </FormItem>
                      )}
                  />
                </div>
            </div>

            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                {frequency === 'one-time' ? `Confirm Donation of ₹${form.getValues("amount") || 0}` : `Pledge Monthly Donation of ₹${form.getValues("amount") || 0}`}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
