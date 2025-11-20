'use server'
import {api} from "@/convex/_generated/api";
import {Id} from "@/convex/_generated/dataModel";
import convex from "@/lib/convexClient";
export async function deleteReceipt(id:string){
    try {
        await convex.mutation(api.receipts.deleteReceipt,{id:id as Id<"receipts">});
        return{
            success:true,
        }
    } catch (error) {
        console.error("Error deleting receipt",error);
        return{
            success:false,
            error:"Failed to delete receipt",
        }
    }
}