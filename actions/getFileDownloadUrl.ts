'use server'
import {api} from "@/convex/_generated/api";
import {Id} from "@/convex/_generated/dataModel";
import convex from "@/lib/convexClient";

export async function getFileDownloadUrl(fileId:Id<"_storage">){
    try {
        const downloadUrl=await convex.query(api.receipts.getReceiptDownloadUrl,{fileId:fileId as Id<"_storage">});
        if(!downloadUrl){
            throw new Error("File not found");
        }
        return{
            success:true,
            downloadUrl,
        }
    } catch (error) {
        console.error("Error getting file download URL:",error);
        return{
            success:false,
            error:"Failed to get file download URL",
        }
    }

}