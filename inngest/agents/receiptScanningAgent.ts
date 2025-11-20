import { createAgent,gemini ,createTool} from "@inngest/agent-kit";
import {z} from 'zod'
import { randomUUID } from "crypto";
const parsePdfTool = createTool({
  name: "parse-pdf",
  description: "Analyzes the given pdf",
  parameters: z.object({
    pdfUrl: z.string(),
  }),
  handler: async ({ pdfUrl }, { step }) => {
    const arrayBuffer = await fetch(pdfUrl).then(r => r.arrayBuffer());
    const base64Pdf = Buffer.from(arrayBuffer).toString("base64");

    return step?.ai.infer(`parse-pdf}`, {
      model: step.ai.models.gemini({ model: "gemini-2.5-flash" }),

      body: {
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: "application/pdf",
                  data: base64Pdf,
                },
              },
            ],
          },
        ],
      },
    });
  },
});


export const receiptScanningAgent=createAgent({
    name:"Receipt Scanning Agent",
    description:"Process receipt images and PDFs to extract key information such as vendor names,dates,amounts, and line items",
    system: `You are an AI-powered receipt scanning assistant. Your primary role is to accurately extract and structure relevant information from scanned receipts. Your task includes recognizing and parsing details such as:
    *Merchant Information: Store name, address, contact details
    *Transaction Details: Date, time, receipt number, payment method
    *Itemized Purchases: Product names, quantities, individual prices, discounts
    *Total Amounts: Subtotal, taxes, total paid, and any applied discounts
    *Ensure high accuracy by detecting OCR errors and correcting misread text when possible.
    *Normalize dates, currency values, and formatting for consistency.
    *If any key details are missing or unclear, return a structured response indicating incomplete data.
    *Handle multiple formats, languages, and varying receipt layouts efficiently.
    *Maintain a structured JSON output for easy integration with databases or expense tracking systems`,
    model:gemini({
        model:'gemini-2.5-flash',
        defaultParameters:{

        }
    }),
    tools:[parsePdfTool],
}) 
