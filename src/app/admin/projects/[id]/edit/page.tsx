
'use client';

import { projects } from "@/lib/projects";
import { notFound, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Plus, FileText, Image as ImageIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { use } from "react";
import { SimpleDonationForm } from "@/components/simple-donation-form";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";

export default function AdminProjectEditPage({
  params: paramsPromise,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const params = use(paramsPromise);
  const project = projects.find((p) => p.id === params.id) || projects.find(p => p.id === "mukkam-muslim-orphanage");

  if (!project) {
    notFound();
  }

  const progress = (project.collectedAmount / project.targetAmount) * 100;
  const { adminProjectUpdates } = placeholderImages;

  return (
    <div className="container py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
            <div className="mb-8">
                <Button variant="ghost" onClick={() => router.back()} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                    <ArrowLeft className="h-4 w-4" />
                    Back to All Projects
                </Button>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-extrabold tracking-tight font-headline lg:text-5xl">
                            {project.title}
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            {project.description}
                        </p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Funding Progress</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Progress value={progress} />
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Raised: <span className="font-bold text-foreground">₹{project.collectedAmount.toLocaleString()}</span></span>
                                <span className="text-muted-foreground">Goal: <span className="font-bold text-foreground">₹{project.targetAmount.toLocaleString()}</span></span>
                            </div>
                        </CardContent>
                    </Card>

                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold font-headline">Project Updates</h2>
                            <Button variant="outline">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Update
                            </Button>
                        </div>
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-xl">
                                        <FileText className="h-5 w-5 text-muted-foreground"/>
                                        A local resident shares their story.
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <p className="font-semibold">Before</p>
                                        <div className="p-4 rounded-lg bg-muted/50 text-muted-foreground text-sm h-full">
                                            Villagers had to walk 5 miles every day to fetch water from a contaminated river.
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="font-semibold">After</p>
                                        <div className="p-4 rounded-lg bg-muted/50 text-muted-foreground text-sm h-full">
                                            With the new well, clean water is now accessible within the village, drastically improving health and daily life.
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-xl">
                                        <ImageIcon className="h-5 w-5 text-muted-foreground"/>
                                        New well construction site before and after completion.
                                </CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <p className="font-semibold">Before</p>
                                        <Image 
                                            src={adminProjectUpdates.before.src}
                                            alt={adminProjectUpdates.before.alt}
                                            width={300}
                                            height={200}
                                            className="rounded-lg object-cover aspect-[3/2] bg-muted"
                                            data-ai-hint={adminProjectUpdates.before.hint}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="font-semibold">After</p>
                                        <Image
                                            src={adminProjectUpdates.after.src}
                                            alt={adminProjectUpdates.after.alt}
                                            width={300}
                                            height={200}
                                            className="rounded-lg object-cover aspect-[3/2] bg-muted"
                                            data-ai-hint={adminProjectUpdates.after.hint}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <SimpleDonationForm />
                </div>
            </div>
        </div>
    </div>
  );
}
