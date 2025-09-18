
import { Logo } from "@/components/logo";
import { Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <Logo />
        <div className="flex flex-col items-center gap-2 sm:items-end">
            <a href="tel:+919876543210" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                <Phone className="h-4 w-4" />
                <span>Helpline: +91 987 654 3210</span>
            </a>
            <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Bairuha Foundation. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
