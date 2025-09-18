
'use client';

import { useState } from 'react';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { DollarSign, Users, Briefcase, Activity } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Tabs,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const donationTrendData = {
    daily: [
        { date: 'Mon', donations: 1200 },
        { date: 'Tue', donations: 2000 },
        { date: 'Wed', donations: 1500 },
        { date: 'Thu', donations: 2800 },
        { date: 'Fri', donations: 1800 },
        { date: 'Sat', donations: 2300 },
        { date: 'Sun', donations: 3100 },
    ],
    weekly: [
        { date: 'Week 1', donations: 10500 },
        { date: 'Week 2', donations: 12000 },
        { date: 'Week 3', donations: 9000 },
        { date: 'Week 4', donations: 14000 },
    ],
    monthly: [
        { date: 'Jan', donations: 45000 },
        { date: 'Feb', donations: 52000 },
        { date: 'Mar', donations: 61000 },
        { date: 'Apr', donations: 55000 },
        { date: 'May', donations: 72000 },
        { date: 'Jun', donations: 68000 },
    ],
};

const liveDonations = [
    { donor: 'Aisha Rahman', project: 'Mukkam Muslim Orphanage', amount: 500 },
    { donor: 'Sandeep Kumar', project: 'Mukkam Muslim Orphanage', amount: 1 },
    { donor: 'Vinod Sharma', project: 'kerala jama-ath council charitable trust', amount: 2500 },
    { donor: 'Priya Singh', project: 'JDT Islam Orphanage', amount: 1000 },
    { donor: 'Amit Patel', project: 'Samastha Vidhyabyasa Board', amount: 750 },
];

const topDonors = [
    { name: 'Ravi Kumar', initials: 'RK', amount: 5000 },
    { name: 'Suresh Gopi', initials: 'SG', amount: 3000 },
    { name: 'Vinod Sharma', initials: 'VS', amount: 2500 },
];

const projectsOverview = [
    { name: 'Mukkam', raised: 45000, goal: 100000 },
    { name: 'JDT', raised: 80000, goal: 120000 },
    { name: 'KJCT', raised: 60000, goal: 75000 },
    { name: 'Markaz', raised: 110000, goal: 150000 },
    { name: 'SVB', raised: 30000, goal: 50000 },
];

type TrendPeriod = "daily" | "weekly" | "monthly";

export default function AdminDashboardPage() {
    const [trendPeriod, setTrendPeriod] = useState<TrendPeriod>("daily");

    return (
        <div className="py-12 md:py-16 px-4 md:px-8">
            <div className="mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight font-headline">
                    Admin Dashboard
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Welcome, Admin! Here's an overview of your platform's activity.
                </p>
            </div>

            <div className="grid gap-6 mb-12 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Raised</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹16,103</div>
                        <p className="text-xs text-muted-foreground">from 16 donations</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">Across various causes</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Staff Members</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">4</div>
                        <p className="text-xs text-muted-foreground">Making a difference</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Donations this Month</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+₹4,532</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8">
                <Card className="col-span-full">
                    <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <CardTitle>Donation Trends</CardTitle>
                            <CardDescription>View daily, weekly, or monthly donation totals.</CardDescription>
                        </div>
                        <Tabs value={trendPeriod} onValueChange={(value) => setTrendPeriod(value as TrendPeriod)} className="mt-4 sm:mt-0">
                            <TabsList>
                                <TabsTrigger value="daily">Daily</TabsTrigger>
                                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={donationTrendData[trendPeriod]}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={12} />
                                    <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `₹${value / 1000}k`} />
                                    <Tooltip cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 2 }} contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                    <Line type="monotone" dataKey="donations" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid gap-8 lg:grid-cols-10">
                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle>Live Donation Feed</CardTitle>
                            <CardDescription>A real-time stream of incoming donations.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Donor</TableHead>
                                        <TableHead>Project</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {liveDonations.map((donation, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="font-medium">{donation.donor}</TableCell>
                                            <TableCell>{donation.project}</TableCell>
                                            <TableCell className="text-right">₹{donation.amount.toLocaleString()}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-3">
                        <CardHeader>
                            <CardTitle>Top Donors</CardTitle>
                            <CardDescription>Highest contributions for this month.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {topDonors.map((donor, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <Avatar>
                                        <AvatarFallback>{donor.initials}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-semibold">{donor.name}</p>
                                    </div>
                                    <div className="font-bold text-primary">₹{donor.amount.toLocaleString()}</div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-3">
                        <CardHeader>
                            <CardTitle>Projects Overview</CardTitle>
                            <CardDescription>Funding progress for active projects.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart
                                    data={projectsOverview}
                                    layout="vertical"
                                    margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                                    barSize={20}
                                    barGap={4}
                                >
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                    <XAxis type="number" tickFormatter={(value) => `₹${value / 1000}k`} axisLine={false} tickLine={false} fontSize={12} />
                                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={12} width={60} />
                                    <Tooltip
                                        cursor={{ fill: 'hsl(var(--muted))' }}
                                        contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                                        content={({ active, payload, label }) => {
                                          if (active && payload && payload.length) {
                                            const data = payload[0].payload;
                                            return (
                                              <div className="min-w-[10rem] rounded-lg border bg-background p-2.5 shadow-sm text-sm">
                                                <p className="font-bold mb-2">{label}</p>
                                                <div className="space-y-1">
                                                  <div className="flex justify-between">
                                                    <span className="text-muted-foreground">Raised:</span>
                                                    <span className="font-semibold text-accent-foreground">₹{(data.raised as number).toLocaleString()}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                    <span className="text-muted-foreground">Goal:</span>
                                                    <span className="font-semibold">₹{(data.goal as number).toLocaleString()}</span>
                                                  </div>
                                                </div>
                                              </div>
                                            );
                                          }
                                          return null;
                                        }}
                                    />
                                    <Legend wrapperStyle={{fontSize: "12px"}}/>
                                    <Bar dataKey="goal" name="Goal" fill="hsl(var(--primary))" radius={4} />
                                    <Bar dataKey="raised" name="Raised" fill="hsl(var(--accent))" radius={4} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
