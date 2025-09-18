'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { projects } from '@/lib/projects';
import { Progress } from '@/components/ui/progress';
import { DollarSign, Target, Handshake, Users } from 'lucide-react';

const chartData = projects.map(project => ({
  name: project.title,
  collected: project.collectedAmount,
  target: project.targetAmount,
  donors: project.donorCount,
}));

const chartConfig = {
  collected: {
    label: 'Collected',
    color: 'hsl(var(--primary))',
  },
  target: {
    label: 'Target',
    color: 'hsl(var(--muted))',
  },
} satisfies ChartConfig;


export default function DashboardPage() {
    const totalCollected = projects.reduce((sum, p) => sum + p.collectedAmount, 0);
    const totalTarget = projects.reduce((sum, p) => sum + p.targetAmount, 0);
    const totalDonors = projects.reduce((sum, p) => sum + p.donorCount, 0);
    const overallProgress = totalTarget > 0 ? (totalCollected / totalTarget) * 100 : 0;
    const fullyFundedProjects = projects.filter(p => p.collectedAmount >= p.targetAmount).length;

  return (
    <div className="container py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl">
          Impact Dashboard
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Track the progress of our fundraising efforts across all projects.
        </p>
      </div>
      
      <div className="grid gap-6 mb-12 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Raised</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalCollected.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Happy Donors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDonors.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Goal</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalTarget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Combined target for all projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projects Funded</CardTitle>
             <Handshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fullyFundedProjects} / {projects.length}</div>
            <p className="text-xs text-muted-foreground">Number of fully funded projects</p>
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
                <span className="text-sm font-bold text-muted-foreground">{overallProgress.toFixed(0)}%</span>
            </CardHeader>
            <CardContent>
                <Progress value={overallProgress} />
                <p className="text-xs text-muted-foreground mt-2">
                    Towards the total fundraising goal.
                </p>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Breakdown</CardTitle>
          <CardDescription>Collected vs. Target Amount for each project</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer config={chartConfig} className="min-h-[500px] w-full">
            <BarChart 
                accessibilityLayer 
                data={chartData} 
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                layout="vertical"
            >
              <CartesianGrid horizontal={false} />
              <YAxis
                dataKey="name"
                type="category"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tick={{ fontSize: 12, fill: 'hsl(var(--foreground))' }}
                width={180}
              />
              <XAxis 
                type="number"
                tickFormatter={(value) =>
                    `₹${(value as number / 1000).toFixed(0)}k`
                }
                axisLine={false}
                tickLine={false}
              />
              <ChartTooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="min-w-[12rem] rounded-lg border bg-background p-2.5 shadow-sm text-sm">
                        <p className="font-bold mb-2">{label}</p>
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Raised</span>
                            <span className="font-semibold">₹{(data.collected as number).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Goal</span>
                            <span className="font-semibold">₹{(data.target as number).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center pt-1 mt-1 border-t">
                            <span className="text-muted-foreground">Donors</span>
                            <span className="font-semibold flex items-center gap-1.5">
                              <Users className="h-4 w-4" />
                              {data.donors.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="collected" fill="var(--color-collected)" radius={4} />
              <Bar dataKey="target" fill="var(--color-target)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
