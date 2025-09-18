
'use client';

import { DonationForm } from "@/components/donation-form";
import { Suspense } from "react";

function DonationPageContent() {
  return (
    <div className="container max-w-2xl py-12 md:py-20">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight font-headline sm:text-4xl">
          Make a Donation
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your support helps us continue our mission. Thank you for your
          generosity.
        </p>
      </div>
      <DonationForm />
    </div>
  );
}

export default function DonatePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DonationPageContent />
    </Suspense>
  );
}
