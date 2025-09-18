
'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Wand2, Info, Users, AlertTriangle, Trash2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export interface Campaign {
  id: string;
  name: string;
  description: string;
  goal: number;
  raised: number;
  donors: { name: string; amount: number; initials: string; }[];
}

export default function AdminEmergencyPage() {
  const { toast } = useToast();
  const [campaignName, setCampaignName] = useState('');
  const [campaignDescription, setCampaignDescription] = useState('');
  const [fundingGoal, setFundingGoal] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [submittedCampaign, setSubmittedCampaign] = useState<Campaign | null>(null);
  const [campaignToDelete, setCampaignToDelete] = useState<Campaign | null>(null);

  useEffect(() => {
    // Load campaigns from localStorage only on the client side after initial render
    // to prevent hydration mismatch errors.
    try {
        const storedCampaigns = localStorage.getItem('emergencyCampaigns');
        if (storedCampaigns) {
            setCampaigns(JSON.parse(storedCampaigns));
        }
    } catch (error) {
        console.error("Could not load campaigns from local storage", error);
    }
  }, []);

  const handleLaunchCampaign = () => {
    if (!campaignName || !campaignDescription || !fundingGoal) {
      toast({
        title: "Missing Information",
        description: "Please fill out all campaign fields.",
        variant: "destructive"
      });
      return;
    }

    const newCampaign: Campaign = {
      id: new Date().toISOString(),
      name: campaignName,
      description: campaignDescription,
      goal: Number(fundingGoal),
      raised: 0,
      donors: [
          { name: "Aisha Khan", amount: 50, initials: "AK" },
          { name: "Rohan Sharma", amount: 100, initials: "RS" },
          { name: "Priya Singh", amount: 25, initials: "PS" }
      ]
    };

    const updatedCampaigns = [...campaigns, newCampaign];
    setCampaigns(updatedCampaigns);

    try {
        localStorage.setItem('emergencyCampaigns', JSON.stringify(updatedCampaigns));
    } catch (error) {
        console.error("Could not save campaign to local storage", error);
    }

    toast({
      title: "Campaign Launched!",
      description: `The "${campaignName}" campaign has been created.`,
    });

    setSubmittedCampaign(newCampaign);
    // Reset form
    setCampaignName('');
    setCampaignDescription('');
    setFundingGoal('');
    setBroadcastMessage('');
  };
  
  const handleDeleteCampaign = () => {
    if (!campaignToDelete) return;

    const updatedCampaigns = campaigns.filter(c => c.id !== campaignToDelete.id);
    setCampaigns(updatedCampaigns);

    try {
        localStorage.setItem('emergencyCampaigns', JSON.stringify(updatedCampaigns));
    } catch (error) {
        console.error("Could not update local storage", error);
    }

    toast({
        title: "Campaign Deleted",
        description: `The campaign "${campaignToDelete.name}" has been removed.`,
    });

    setCampaignToDelete(null);
  };


  return (
    <>
    <div className="py-12 md:py-16 px-4 md:px-8">
        <div className="mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight font-headline">
                Emergency Response
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Launch an urgent donation campaign during a crisis.
            </p>
        </div>
        <div className="space-y-12">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Wand2 className="h-6 w-6 text-primary" />
                        Launch a New Campaign
                    </CardTitle>
                    <CardDescription className="text-base">
                        Fill out the form below to start a new emergency fundraiser and broadcast alerts.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="campaign-name">Campaign Name</Label>
                        <Input id="campaign-name" placeholder="e.g., Hurricane Relief Fund" value={campaignName} onChange={e => setCampaignName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="campaign-description">Campaign Description</Label>
                        <Textarea 
                        id="campaign-description" 
                        placeholder="Briefly describe the crisis and what the funds will be used for."
                        rows={3}
                        value={campaignDescription}
                        onChange={e => setCampaignDescription(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="funding-goal">Funding Goal (₹)</Label>
                        <Input id="funding-goal" type="number" placeholder="50000" value={fundingGoal} onChange={e => setFundingGoal(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="broadcast-message">Broadcast Message</Label>
                        <Textarea 
                        id="broadcast-message" 
                        placeholder="Enter the core message to be included in the alerts (e.g., 'Your help is urgently needed...')"
                        rows={4}
                        value={broadcastMessage}
                        onChange={e => setBroadcastMessage(e.target.value)}
                        />
                        <p className="text-sm text-muted-foreground">
                        This message will be used by the AI to generate Email, SMS, and Push Notifications.
                        </p>
                    </div>
                </CardContent>
                <CardFooter className="flex-col items-start gap-6">
                    <Button onClick={handleLaunchCampaign} variant="secondary">
                        <Wand2 className="mr-2 h-5 w-5" />
                        Launch Emergency Campaign
                    </Button>
                    <div className="flex items-start gap-4 p-4 mt-4 border rounded-lg">
                        <Info className="h-6 w-6 text-muted-foreground mt-1 flex-shrink-0"/>
                        <div>
                            <h3 className="font-semibold">How It Works</h3>
                            <p className="text-muted-foreground text-sm mt-1">
                                When you launch a campaign, an AI will generate alert messages. A new project will be created to track donations, and an alert will appear on the main dashboard. In a real app, this would also send push notifications, emails, and SMS messages to all users.
                            </p>
                        </div>
                    </div>
                </CardFooter>
            </Card>

            <div className="space-y-8">
                <div className="space-y-1">
                    <h2 className="text-3xl font-extrabold tracking-tight font-headline">
                        Live Emergency Campaigns
                    </h2>
                    <p className="text-muted-foreground">
                        Monitor the progress of all active emergency fundraisers.
                    </p>
                </div>
                {campaigns.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {campaigns.map((campaign) => (
                            <Card key={campaign.id} className="flex flex-col">
                                <CardHeader>
                                    <CardTitle className="flex items-start gap-2">
                                        <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0" />
                                        <span>{campaign.name}</span>
                                    </CardTitle>
                                    <CardDescription>{campaign.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <Progress value={(campaign.raised / campaign.goal) * 100} className="h-2" />
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Raised: <span className="font-bold text-foreground">₹{campaign.raised.toLocaleString()}</span></span>
                                        <span className="text-muted-foreground">Goal: <span className="font-bold text-foreground">₹{campaign.goal.toLocaleString()}</span></span>
                                    </div>
                                    
                                    <div className="space-y-3 pt-4 border-t">
                                      <h4 className="font-semibold flex items-center gap-2 text-sm">
                                        <Users className="h-4 w-4"/> Recent Donors
                                      </h4>
                                      {campaign.donors.map((donor, i) => (
                                          <div key={i} className="flex items-center gap-3">
                                              <Avatar className="h-8 w-8">
                                                  <AvatarFallback>{donor.initials}</AvatarFallback>
                                              </Avatar>
                                              <p className="text-sm font-medium">{donor.name}</p>
                                              <p className="ml-auto text-sm font-semibold text-primary">+₹{donor.amount}</p>
                                          </div>
                                      ))}
                                    </div>
                                </CardContent>
                                <CardFooter className="border-t pt-4">
                                    <Button
                                        variant="outline"
                                        className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
                                        onClick={() => setCampaignToDelete(campaign)}
                                    >
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete Campaign
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 px-6 border-2 border-dashed rounded-lg">
                        <h3 className="text-xl font-semibold">No Live Campaigns</h3>
                        <p className="text-muted-foreground mt-2 mb-4">You haven't launched any emergency campaigns yet.</p>
                    </div>
                )}
            </div>
        </div>
    </div>
    
    <Dialog open={!!submittedCampaign} onOpenChange={() => setSubmittedCampaign(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Campaign Launched Successfully!</DialogTitle>
                <DialogDescription>
                    The campaign "{submittedCampaign?.name}" is now live. Here are the details.
                </DialogDescription>
            </DialogHeader>
            {submittedCampaign && (
                <div className="space-y-4 py-4">
                    <h4 className="font-bold text-lg">{submittedCampaign.name}</h4>
                    <p><span className="font-semibold">Description:</span> {submittedCampaign.description}</p>
                    <p><span className="font-semibold">Goal:</span> ₹{submittedCampaign.goal.toLocaleString()}</p>
                </div>
            )}
            <DialogFooter>
                <Button onClick={() => setSubmittedCampaign(null)}>Close</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>

    <AlertDialog open={!!campaignToDelete} onOpenChange={() => setCampaignToDelete(null)}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the campaign
                    <span className="font-semibold"> &quot;{campaignToDelete?.name}&quot; </span>.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                    onClick={handleDeleteCampaign}
                    className="bg-destructive hover:bg-destructive/90"
                >
                    Delete
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
