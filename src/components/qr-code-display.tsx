'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { QrCode } from "lucide-react";
import Image from "next/image";

interface QrCodeDisplayProps {
  projectTitle: string;
  qrCodeUrl: string;
}

export function QrCodeDisplay({ projectTitle, qrCodeUrl }: QrCodeDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <button className="flex items-center justify-center w-16 h-16 rounded-lg border bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
            <QrCode className="h-8 w-8 text-primary" />
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-xs bg-white">
          <DialogHeader>
            <DialogTitle>Donate to {projectTitle}</DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-center p-4">
            <Image
              src={qrCodeUrl}
              alt={`QR code for ${projectTitle}`}
              width={200}
              height={200}
              data-ai-hint="qr code"
            />
          </div>
          <DialogDescription className="text-center">
            Scan this code with your phone to donate.
          </DialogDescription>
        </DialogContent>
      </Dialog>
      <p className="text-sm text-muted-foreground text-center max-w-[180px]">
        Click the icon above to display the QR code for easy mobile donations.
      </p>
    </div>
  );
}
