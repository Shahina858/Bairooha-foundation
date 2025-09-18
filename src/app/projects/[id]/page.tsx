import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { QrCodeDisplay } from "@/components/qr-code-display";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default function ProjectDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const progress = (project.collectedAmount / project.targetAmount) * 100;

  return (
    <div className="container py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="w-fit text-sm">
              {project.category}
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight font-headline lg:text-5xl">
              {project.title}
            </h1>
            <p className="text-lg text-muted-foreground">
              {project.longDescription}
            </p>
          </div>

          <Card>
            <CardHeader>
                <CardTitle>Fundraising Progress ({progress.toFixed(0)}%)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Progress value={progress} />
                <div className="flex justify-between text-sm font-medium">
                    <span className="text-muted-foreground">
                        Raised: <span className="font-bold text-foreground">₹{project.collectedAmount.toLocaleString()}</span>
                    </span>
                    <span className="text-muted-foreground">
                        Goal: <span className="font-bold text-foreground">₹{project.targetAmount.toLocaleString()}</span>
                    </span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground border-t pt-4">
                    <Users className="h-4 w-4 mr-2 text-primary" />
                    <span className="font-bold text-foreground">{project.donorCount.toLocaleString()}</span>
                    <span className="ml-1">donors have contributed so far.</span>
                </div>
            </CardContent>
            <CardFooter className="border-t pt-6 flex justify-center">
              <QrCodeDisplay projectTitle={project.title} qrCodeUrl={project.qrCodeUrl} />
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Impact Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {project.impactMetrics.map((metric) => (
                  <li key={metric.label} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">
                      <strong className="font-semibold text-foreground">
                        {metric.value}
                      </strong>{" "}
                      <span className="text-muted-foreground">{metric.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Button
            size="lg"
            asChild
            className="w-full sm:w-auto text-lg bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href={`/donate?projectId=${project.id}`}>
              Contribute to this Project
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
