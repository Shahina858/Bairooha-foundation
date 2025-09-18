
'use client';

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
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Mail, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const topDonors = [
    {
      initials: 'RK',
      name: 'Ravi Kumar',
      email: 'ravi.kumar@example.com',
      engagement: 95,
      totalDonated: 5000,
      donations: 1,
      lastDonation: 'September 11, 2025',
    },
    {
      initials: 'SG',
      name: 'Suresh Gopi',
      email: 'suresh.gopi@example.com',
      engagement: 85,
      totalDonated: 3000,
      donations: 1,
      lastDonation: 'September 11, 2025',
    },
    {
      initials: 'VS',
      name: 'Vinod Sharma',
      email: 'vinod.sharma@example.com',
      engagement: 80,
      totalDonated: 2500,
      donations: 1,
      lastDonation: 'September 11, 2025',
    },
    {
      initials: 'SK',
      name: 'Sandeep Kumar',
      email: 'sandeep.kumar@example.com',
      engagement: 40,
      totalDonated: 3,
      donations: 3,
      lastDonation: 'September 11, 2025',
    },
    {
      initials: 'AP',
      name: 'Arun Prasad',
      email: 'arun.prasad@example.com',
      engagement: 50,
      totalDonated: 100,
      donations: 1,
      lastDonation: 'September 11, 2025',
    },
    {
      initials: 'HI',
      name: 'Hafsa Ibrahim',
      email: 'hafsa.ibrahim@example.com',
      engagement: 75,
      totalDonated: 2000,
      donations: 1,
      lastDonation: 'July 15, 2024',
    },
    {
      initials: 'CP',
      name: 'Chandran Pillai',
      email: 'chandran.pillai@example.com',
      engagement: 70,
      totalDonated: 1000,
      donations: 1,
      lastDonation: 'July 20, 2024',
    },
    {
      initials: 'AR',
      name: 'Aisha Rahman',
      email: 'aisha.rahman@example.com',
      engagement: 65,
      totalDonated: 500,
      donations: 1,
      lastDonation: 'July 22, 2024',
    },
    {
      initials: 'FB',
      name: 'Fathima Basheer',
      email: 'fathima.basheer@example.com',
      engagement: 60,
      totalDonated: 300,
      donations: 1,
      lastDonation: 'July 17, 2024',
    },
    {
      initials: 'BV',
      name: 'Biju Varghese',
      email: 'biju.varghese@example.com',
      engagement: 55,
      totalDonated: 250,
      donations: 1,
      lastDonation: 'July 21, 2024',
    },
    {
      initials: 'DM',
      name: 'Divya Menon',
      email: 'divya.menon@example.com',
      engagement: 52,
      totalDonated: 150,
      donations: 1,
      lastDonation: 'July 19, 2024',
    },
    {
      initials: 'GN',
      name: 'Gopalakrishnan Nair',
      email: 'gopalakrishnan.nair@example.com',
      engagement: 48,
      totalDonated: 50,
      donations: 1,
      lastDonation: 'July 16, 2024',
    },
  ];

function getInitials(name: string) {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

export default function AdminDonorsPage() {
  const { toast } = useToast();
  
  const handleSendThankYou = (donorName: string, donorEmail: string) => {
    // In a real app, this would trigger an email service.
    console.log(`Sending thank you email to ${donorName} at ${donorEmail}`);
    
    toast({
      title: "Thank You Sent!",
      description: `An email has been sent to ${donorName} at ${donorEmail}.`,
    });
  };
  
  return (
    <div className="py-12 md:py-16 px-4 md:px-8">
        <div className="mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight font-headline">
                Donors
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                A list of all individuals and organizations that have donated.
            </p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-primary" />
                    Top Supporters
                </CardTitle>
                <CardDescription>
                    Our most engaged donors based on contributions and frequency.
                </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="pl-6">Donor</TableHead>
                            <TableHead>Engagement Score</TableHead>
                            <TableHead>Total Donated</TableHead>
                            <TableHead>Donations</TableHead>
                            <TableHead>Last Donation</TableHead>
                            <TableHead className="text-right pr-6">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {topDonors.map((donor) => {
                            return (
                                <TableRow key={donor.name}>
                                    <TableCell className="pl-6">
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarFallback>{donor.initials}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{donor.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Progress value={donor.engagement} className="w-24 h-1.5"/>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-mono">₹{donor.totalDonated.toLocaleString()}</TableCell>
                                    <TableCell>{donor.donations}</TableCell>
                                    <TableCell>{donor.lastDonation}</TableCell>
                                    <TableCell className="text-right pr-6">
                                        <Button variant="outline" size="sm" onClick={() => handleSendThankYou(donor.name, donor.email)}>
                                            <Mail className="mr-2 h-4 w-4" />
                                            Send Thank You
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
