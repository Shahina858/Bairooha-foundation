
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects as initialProjects, type Project } from "@/lib/projects";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, QrCode, Edit } from "lucide-react";
import Link from "next/link";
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
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [projectForQr, setProjectForQr] = useState<Project | null>(null);
  const { toast } = useToast();
  const [isAddProjectDialogOpen, setIsAddProjectDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    goal: ''
  });

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter((p) => p.id !== projectId));
    toast({
      title: "Project Deleted",
      description: `The project "${projectToDelete?.title}" has been successfully deleted.`,
    });
    setProjectToDelete(null);
  };

  const handleDownloadQr = async (project: Project) => {
    try {
      const response = await fetch(project.qrCodeUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${project.id}-qrcode.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("QR Code download failed:", error);
      toast({
        title: "Download Failed",
        description: "Could not download the QR code image.",
        variant: "destructive",
      });
    }
  };
  
  const handleSaveProject = () => {
    if (!newProject.name || !newProject.description || !newProject.goal) {
        toast({
            title: "Missing Information",
            description: "Please fill out all fields to create a new project.",
            variant: "destructive",
        });
        return;
    }

    const newProjectData: Project = {
        id: newProject.name.toLowerCase().replace(/\s+/g, '-'), // Simple ID generation
        title: newProject.name,
        description: newProject.description,
        category: 'Uncategorized', // Default category
        longDescription: newProject.description,
        impactMetrics: [],
        collectedAmount: 0,
        targetAmount: Number(newProject.goal),
        donorCount: 0,
        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`https://example.com/donate?projectId=${newProject.name.toLowerCase().replace(/\s+/g, '-')}`)}`,
    };

    setProjects(prevProjects => [newProjectData, ...prevProjects]);
    
    toast({
        title: "Project Created",
        description: `The project "${newProject.name}" has been successfully added.`,
    });

    // Reset form and close dialog
    setNewProject({ name: '', description: '', goal: '' });
    setIsAddProjectDialogOpen(false);
  };

  return (
    <div className="py-12 md:py-16 px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-headline">
                    Projects
                </h1>
                <p className="text-muted-foreground">
                    Manage your charity's ongoing projects.
                </p>
            </div>
            <Dialog open={isAddProjectDialogOpen} onOpenChange={setIsAddProjectDialogOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Add New Project
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add New Project</DialogTitle>
                        <DialogDescription>
                            Fill in the details for the new charity project.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                value={newProject.name}
                                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                                className="col-span-3"
                                placeholder="e.g., Clean Water Initiative"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label htmlFor="description" className="text-right pt-2">
                                Description
                            </Label>
                            <Textarea
                                id="description"
                                value={newProject.description}
                                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                className="col-span-3"
                                placeholder="Project details..."
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="goal" className="text-right">
                                Goal (₹)
                            </Label>
                            <Input
                                id="goal"
                                type="number"
                                value={newProject.goal}
                                onChange={(e) => setNewProject({ ...newProject, goal: e.target.value })}
                                className="col-span-3"
                                placeholder="50000"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                           <Button type="button" variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="button" onClick={handleSaveProject}>Save Project</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
                const progress = (project.collectedAmount / project.targetAmount) * 100;
                const isFunded = progress >= 100;

                return (
                    <Card key={project.id} className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                                {isFunded && <Badge className="bg-green-100 text-green-800">Funded</Badge>}
                            </div>
                            <CardDescription>{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-4">
                            <div className="space-y-2">
                                <Progress value={progress} />
                                <div className="flex justify-between text-sm text-muted-foreground">
                                    <span>Raised: ₹{project.collectedAmount.toLocaleString()}</span>
                                    <span>Goal: ₹{project.targetAmount.toLocaleString()}</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="grid grid-cols-2 gap-2">
                           <Button asChild variant="outline">
                             <Link href={`/admin/projects/${project.id}`}>View Details</Link>
                           </Button>
                           <div className="flex items-center gap-2">
                             <Button asChild variant="outline" size="icon" className="w-full">
                                <Link href={`/admin/projects/${project.id}/edit`}>
                                   <Edit className="h-4 w-4" />
                                </Link>
                             </Button>
                             <Button variant="outline" size="icon" className="w-full" onClick={() => setProjectForQr(project)}>
                                <QrCode className="h-4 w-4" />
                             </Button>
                             <Button variant="destructive" size="icon" className="w-full" onClick={() => setProjectToDelete(project)}>
                                <Trash2 className="h-4 w-4" />
                             </Button>
                           </div>
                        </CardFooter>
                    </Card>
                );
            })}
        </div>

        <AlertDialog open={!!projectToDelete} onOpenChange={(isOpen) => !isOpen && setProjectToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the project
                        <span className="font-semibold"> &quot;{projectToDelete?.title}&quot; </span>
                        and remove its data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={() => handleDeleteProject(projectToDelete!.id)}
                        className="bg-destructive hover:bg-destructive/90"
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

        <Dialog open={!!projectForQr} onOpenChange={(isOpen) => !isOpen && setProjectForQr(null)}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>QR Code for {projectForQr?.title}</DialogTitle>
                    <DialogDescription>
                        Scan this code to view the project details page.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center justify-center p-4">
                    <Image
                        src={projectForQr?.qrCodeUrl || ''}
                        alt={`QR code for ${projectForQr?.title}`}
                        width={250}
                        height={250}
                        data-ai-hint="qr code"
                    />
                </div>
                <DialogFooter className="sm:justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setProjectForQr(null)}>
                        Close
                    </Button>
                    <Button type="button" onClick={() => handleDownloadQr(projectForQr!)}>
                        Download
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
}
