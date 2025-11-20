import {
    gemini,
    createNetwork,
    getDefaultRoutingAgent
} from "@inngest/agent-kit";
import { databaseAgent } from "./agents/databaseAgent";
import { receiptScanningAgent } from "./agents/receiptScanningAgent";
import { createServer } from "@inngest/agent-kit/server";
import { inngest } from "@/inngest/client";
import Events from "./constants";
const agentNetwork = createNetwork({
    name:"Agent Team",
    agents:[
        databaseAgent,
        receiptScanningAgent
    ],
    defaultModel:gemini({
        model: "gemini-2.5-flash",
    }),
    defaultRouter:({network})=>{
        const savedToDatabase=network.state.kv.get("saved-to-database");
        if(savedToDatabase!==undefined){
            return undefined;
        }
        return getDefaultRoutingAgent();
    }
});

export const server=createServer({
    agents:[databaseAgent,receiptScanningAgent],
    networks:[agentNetwork]
})

export const extractAndSavePDF=inngest.createFunction(
    {id:"Extract PdF and Save in Database"},
    {event:Events.EXTRACT_DATA_FROM_PDF_AND_SAVE_TO_DATABASE},
    async ({event})=>{
        const result=await agentNetwork.run(
            `Extract the key data from this pdf:${event.data.url}.Once the data is extracted ,save it to the database using the receiptId:${event.data.receiptId}.Once the receipt is successfullt saved to the database you can terminate the agent process.`
        );
        return result.state.kv.get("receipt");
    }
)
