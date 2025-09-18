
'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { useRouter, usePathname } from "next/navigation";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkScreenSize = () => {
      return window.innerWidth < 425;
    };

    // Set initial state and run check
    const initialIsMobile = checkScreenSize();
    setIsMobileView(initialIsMobile);
    if (initialIsMobile && pathname === '/') {
      router.replace('/donate');
    }
    
    // Hide splash screen after 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    // Check guest status on client-side
    setIsGuest(localStorage.getItem('isGuest') === 'true');

    const handleResize = () => {
      const isMobile = checkScreenSize();
      if (isMobile && pathname === '/') {
        router.replace('/donate');
      }
    };

    window.addEventListener('resize', handleResize);


    return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', handleResize);
    };
  }, [router, pathname]);

  const featuredProjects = projects.filter(project => project.isHighlighted);

  // If redirecting on mobile, show a loading state to prevent content flash.
  if (isMobileView && pathname === '/') {
    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
            <Logo className="text-5xl animate-pulse" />
        </div>
    );
  }

  return (
    <>
      {/* Splash Screen */}
      <div
        className={cn(
          "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500",
          isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <Logo className="text-5xl animate-pulse" />
      </div>

      {/* Main Content */}
      <div className={cn(
        "flex flex-col transition-opacity duration-500",
        isLoading ? "opacity-0" : "opacity-100"
      )}>
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-6 text-center">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Giving with Faith, Building a Better World
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Our mission is to empower communities through faith-based charity, supporting impactful projects with transparency and compassion. Join us in making a difference.
              </p>
              <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center">
                <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/donate">Donate Now</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#projects" className="group">
                    Explore Projects
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-20 md:py-24 lg:py-28">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Projects</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        These spotlight projects are making a significant impact. Join us in supporting them.
                    </p>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
                    {featuredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>

        {/* All Projects Section */}
        <section id="projects" className="py-20 md:py-24 lg:py-28 bg-card">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold text-center mb-12 font-headline sm:text-4xl">
              Explore All Projects
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">How It Works</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">A Simple Path to Impact</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We make it easy for you to find projects you care about and see the difference you're making.
                </p>
              </div>
            </div>
            <div
              className={cn(
                "mx-auto grid max-w-5xl items-center gap-6 py-12 lg:gap-12",
                isGuest ? "lg:grid-cols-2" : "lg:grid-cols-3"
              )}
            >
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">1</div>
                <h3 className="text-xl font-bold mt-4">Discover a Project</h3>
                <p className="text-muted-foreground">Browse our curated list of projects and find one that resonates with you.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">2</div>
                <h3 className="text-xl font-bold mt-4">Make a Donation</h3>
                <p className="text-muted-foreground">Contribute securely with a one-time or monthly donation to support the project's goals.</p>
              </div>
              {!isGuest && (
                <div className="grid gap-1 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">3</div>
                  <h3 className="text-xl font-bold mt-4">Track the Impact</h3>
                  <p className="text-muted-foreground">Follow the project's progress and see how your generosity is creating positive change.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
