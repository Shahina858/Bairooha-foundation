import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl">
          Explore All Projects
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Browse our full list of projects and find one that resonates with you.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
