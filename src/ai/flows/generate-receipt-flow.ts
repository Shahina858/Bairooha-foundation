
'use server';
/**
 * @fileOverview A flow for generating donation receipts.
 *
 * - generateReceipt - A function that creates a donation receipt.
 * - GenerateReceiptInput - The input type for the generateReceipt function.
 * - GenerateReceiptOutput - The return type for the generateReceipt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateReceiptInputSchema = z.object({
  name: z.string().describe('The name of the donor.'),
  amount: z.number().describe('The amount of the donation.'),
  date: z.string().describe('The date of the donation.'),
  projectName: z.string().describe('The name of the project the donation is for.'),
});
export type GenerateReceiptInput = z.infer<typeof GenerateReceiptInputSchema>;

const GenerateReceiptOutputSchema = z.object({
  receiptText: z.string().describe('The full text content of the donation receipt, formatted for display.'),
});
export type GenerateReceiptOutput = z.infer<typeof GenerateReceiptOutputSchema>;

export async function generateReceipt(input: GenerateReceiptInput): Promise<GenerateReceiptOutput> {
  return generateReceiptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateReceiptPrompt',
  input: {schema: GenerateReceiptInputSchema},
  output: {schema: GenerateReceiptOutputSchema},
  prompt: `You are an accountant for a non-profit organization called "Bairuha Foundation". Your task is to generate an official donation receipt.

The receipt should be professional, clear, and contain all the necessary information. It must be plain text, suitable for display in a <pre> tag. Use line breaks and spacing to format it nicely.

Include the following details in the receipt:
- Organization Name: Bairuha Foundation
- A "Official Donation Receipt" title.
- A unique receipt number (generate a random 8-digit number).
- Date of issue (use the provided date).
- Donor's Name: {{{name}}}
- Donation Amount: ₹{{{amount}}} (format as currency, e.g., ₹50.00)
- Donated to: {{{projectName}}}
- A thank you message: JazakAllah Khairan for your generous contribution.
- A statement confirming that "Bairuha Foundation" is a registered non-profit organization and that no goods or services were provided in exchange for this contribution.

Generate the 'receiptText' field.
`,
});

const generateReceiptFlow = ai.defineFlow(
  {
    name: 'generateReceiptFlow',
    inputSchema: GenerateReceiptInputSchema,
    outputSchema: GenerateReceiptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
