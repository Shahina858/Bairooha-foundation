'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { projects } from '@/lib/projects';
import { generateReceipt, type GenerateReceiptOutput } from '@/ai/flows/generate-receipt-flow';
import { Loader2, Download, CheckCircle2 } from 'lucide-react';

function SuccessPageContent() {
    const searchParams = useSearchParams();
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [projectId, setProjectId] = useState<string | null>(null);
    const [frequency, setFrequency] = useState<string | null>(null);
    const [date, setDate] = useState('');
    
    const [isLoading, setIsLoading] = useState(false);
    const [receipt, setReceipt] = useState<GenerateReceiptOutput | null>(null);

    useEffect(() => {
        setName(searchParams.get('name') || 'Anonymous');
        setAmount(searchParams.get('amount') || '0');
        setProjectId(searchParams.get('projectId'));
        setFrequency(searchParams.get('frequency'));
        setDate(new Date().toLocaleDateString());
    }, [searchParams]);

    const project = projects.find(p => p.id === projectId);
    const projectName = project ? project.title : 'All Projects';

    const handleGenerateReceipt = async () => {
        setIsLoading(true);
        setReceipt(null);
        try {
            const result = await generateReceipt({
                name,
                amount: Number(amount),
                date,
                projectName,
            });
            setReceipt(result);
        } catch (error) {
            console.error('Failed to generate receipt:', error);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!name || !amount) {
        return <div className="container flex items-center justify-center min-h-[50vh]"><Loader2 className="h-8 w-8 animate-spin text-primary"/></div>;
    }

    return (
        <div className="container max-w-2xl py-12 md:py-20">
            <Card>
                <CardHeader className="text-center items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-4">
                        <CheckCircle2 className="h-10 w-10 text-green-600" />
                    </div>
                    <CardTitle className="text-3xl">Thank You, {name}!</CardTitle>
                    <CardDescription className="text-lg">
                        Your generous donation has been successfully processed.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="rounded-lg border bg-muted/50 p-4 space-y-2 text-sm">
                        <h3 className="font-semibold text-base mb-2">Donation Summary</h3>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Amount:</span>
                            <span className="font-semibold">₹{Number(amount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Frequency:</span>
                            <span className="font-semibold capitalize">{frequency}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Designation:</span>
                            <span className="font-semibold">{projectName}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Date:</span>
                            <span className="font-semibold">{date}</span>
                        </div>
                    </div>

                    {!receipt && (
                        <Button onClick={handleGenerateReceipt} disabled={isLoading} className="w-full">
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                            Generate Donation Proof
                        </Button>
                    )}

                    {receipt && (
                        <div className="space-y-4">
                            <h3 className="font-semibold text-center text-lg">Your Official Receipt</h3>
                            <div className="rounded-lg border bg-white p-6 font-mono text-sm whitespace-pre-wrap shadow-inner">
                                {receipt.receiptText}
                            </div>
                            <Button onClick={() => window.print()} className="w-full">
                                <Download className="mr-2 h-4 w-4" />
                                Print or Save as PDF
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

export default function DonateSuccessPage() {
    return (
        <Suspense fallback={<div className="container flex items-center justify-center min-h-[50vh]"><Loader2 className="h-8 w-8 animate-spin text-primary"/></div>}>
            <SuccessPageContent />
        </Suspense>
    )
}
