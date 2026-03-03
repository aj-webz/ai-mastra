import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { catProducts,CatProductSchema } from "../products";
import type { CatProduct } from "../products";


export const listCatProducts = createTool({
    id:"listCatProducts",
    description:"List all available cat products",
    inputSchema:z.object({
    age: z.enum(["adult", "small", "both"]).optional().describe("Filter by cat age group"),
    maxPrice: z.number().optional().describe("Filter products below this price in INR"),
    type: z.enum(["dry", "wet", "raw", "treat"]).optional().describe("Filter by food type"),
    }),
    outputSchema: z.array(CatProductSchema),
    execute: async({age,maxPrice,type}) =>
    {
        let results: CatProduct[] = catProducts;
         if (age !== undefined) 
            {
                results = results.filter((p) => p.age === age || p.age === "both");
            }
    if (maxPrice !== undefined) {
        results = results.filter((p) => p.price <= maxPrice); 
    }
    if (type !== undefined){
         results = results.filter((p) => p.type === type);
        }
    return z.array(CatProductSchema).parse(results);
    }
})