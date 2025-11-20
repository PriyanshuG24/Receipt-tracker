'use server'
import { api } from "@/convex/_generated/api";
import convex from "@/lib/convexClient";
import {currentUser} from "@clerk/nextjs/server";
import {getFileDownloadUrl} from "./getFileDownloadUrl";
import { inngest } from "@/inngest/client";
import Events from "@/inngest/constants";
export async function uploadPDF(formData:FormData){
    const user=await currentUser();
    if(!user){
        return {
            success:false,
            error:"User not found"
        }
    }
    try {
        const file=formData.get("file") as File;
        if(!file){
            return {
                success:false,
                error:"File not found"
            }
        }
        if(!file.type.includes("pdf") && !file.name.toLowerCase().endsWith(".pdf")){
            return {
                success:false,
                error:"Only PDF files are allowed"
            }
        }
        //get upload url from convex
        const uploadUrl=await convex.mutation(api.receipts.generateUploadUrl,{});
        console.log("uploadUrl::::\n",uploadUrl);
        const arrayBuffer=await file.arrayBuffer();
        const buffer=new Uint8Array(arrayBuffer);
        const response=await fetch(uploadUrl,{
            method:"POST",
            headers:{
                "Content-Type":"application/pdf",
            },
            body:buffer,
        })
        if(!response.ok){
            return {
                success:false,
                error:"Failed to upload PDF"
            }
        }
        const {storageId}=await response.json();
        const receiptId=await convex.mutation(api.receipts.storeReceipt,{
            userId:user.id,
            fileId:storageId,
            fileName:file.name,
            size:file.size,
            mimeType:file.type,
        })
        const fileUrl=await getFileDownloadUrl(storageId);
        console.log("fileUrl::::\n",fileUrl);
        //TODO triiger ingest agent flow
        await inngest.send({
            name:Events.EXTRACT_DATA_FROM_PDF_AND_SAVE_TO_DATABASE,
            data:{
                url:fileUrl.downloadUrl,
                receiptId,
            }
        })
        return {
            success:true,
            data:{
                receiptId,
                fileName:file.name
            }
        }
    } catch (error) {
        console.error("Error uploading PDF:",error);
        return {
            success:false,
            error:"Failed to upload PDF"
        }
    }
    
}