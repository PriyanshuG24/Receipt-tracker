import convex from "@/lib/convexClient";
import { createAgent, createTool, gemini } from "@inngest/agent-kit";
import { api } from "@/convex/_generated/api";
import {z} from "zod";
import { Id } from "@/convex/_generated/dataModel";
import client from "@/lib/schematic";
import { randomUUID } from "crypto";
import { step } from "inngest";
const saveToDatabaseTool=createTool({
    name:"save-to-database",
    description:"Saves to given data to the convex database",
    parameters:z.object({
        fileDisplayName:z.string().describe("The readable diaply name of the receipt to show in the ui.If the file name is not human readable,use this ot give a more readable name"),
        receiptId:z.string().describe("The id of the receipt to update"),
        merchantName:z.string(),
        merchantAddress:z.string(),
        merchantContact:z.string(),
        transactionDate:z.string(),
        transactionAmount:z.string().describe("The total amount of the transaction,summinh all the items on the receipt"),
        receiptSummary:z.string().describe("A summary of the including the merchant name,address,contact,transaction date,transaction amount, and currency.Inlcude a human readable summary of the receipt.Mention both invoice number and receipt number if both are present.Include some key details about the items on the receipt this is a special featured summary so it should include some key details about the items on the receipt with some context"),
        currency:z.string(),
        items:z.array(
            z.object({
                name:z.string(),
                quantity:z.number(),
                unitPrice:z.number(),
                totalPrice:z.number(),
            })
            .describe("An array of items on the receipt.Include the name ,quantity ,unit price,and total price pf each items"),
        ),
    }),
    handler:async(params,context)=>{
        const {
            fileDisplayName,
            receiptId,
            merchantName,
            merchantAddress,
            merchantContact,
            transactionDate,
            transactionAmount,
            receiptSummary,
            currency,
            items,
        }=params;
        const result=await context.step?.run(
            `save-receipt-to-database`,
            async()=>{
                try {
                    const {userId}=await convex.mutation(api.receipts.updateReceiptWithExtractedData,{
                        id:receiptId as Id<"receipts">,
                        fileDisplayName,
                        merchantName,
                        merchantAddress,
                        merchantContact,
                        transactionDate,
                        transactionAmount,
                        receiptSummary,
                        currency,
                        items,
                    })
                    await client.track({
                        event:"scan",
                        company:{
                            id:userId,
                        },
                        user:{
                            id:userId,
                        }
                    })
                    return {
                        addedToDb:'Success',
                        receiptId,
                        fileDisplayName,
                        merchantName,
                        merchantAddress,
                        merchantContact,
                        transactionDate,
                        transactionAmount,
                        receiptSummary,
                        currency,
                        items,
                    }

                } catch (error) {
                    return {
                        addedToDb:'Failed',
                        error:error instanceof Error ? error.message : "Unknown error",
                    }
                }
            }
        )
        if(result?.addedToDb==='Success'){
            context.network?.state.kv.set("saved-to-database",true);
            context.network?.state.kv.set("receipt",receiptId);
        }
        return result;
    },
})
export const databaseAgent=createAgent({
    name:"Database Agent",
    description:"responsible for taking key information regarding receipts and saving it to the convex database.",
    system:"You are a helpful assistant that takes key information regarding receipts and saves it to the convex database.",
    model:gemini({
        model:'gemini-2.5-flash',
    }),
    tools:[saveToDatabaseTool]
})