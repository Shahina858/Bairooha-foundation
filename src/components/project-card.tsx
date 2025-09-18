import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/projects";
import { ArrowRight, Star, QrCode } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`} className="group block h-full">
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1.5">
        <CardContent className="p-6 flex-grow relative">
          <div className="absolute top-6 right-6 text-muted-foreground group-hover:text-primary transition-colors">
            <QrCode className="h-5 w-5" />
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="secondary">{project.category}</Badge>
            {project.isHighlighted && (
              <Badge variant="default" className="animate-pulse border-transparent bg-accent text-accent-foreground hover:bg-accent/90">
                <Star className="mr-1 h-3 w-3" />
                Spotlight
              </Badge>
            )}
          </div>
          <CardTitle className="text-xl mb-2 font-headline pr-8">
            {project.title}
          </CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="flex items-center text-primary font-semibold">
            <span>View Details</span>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
