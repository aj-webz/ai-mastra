import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { dogProducts ,ProductSchema } from "../products";
import type { Product } from "../products";

export const listDogProducts = createTool(
    {
        id: "listDogProducts",
        description: "List all available dog food products",
        inputSchema: z.object({
              maxPrice: z.number().optional().describe("Filter products below this price in INR"),
             type: z.enum(["dry", "wet", "raw", "treat"]).optional().describe("Filter by food type"),
        }),
        outputSchema: z.array(ProductSchema),
        execute: async ({maxPrice,type}) => 
        {
            let results:Product[] = dogProducts;
            if(maxPrice!==undefined)
            {
                results = results.filter((prod) => prod.price <= maxPrice );
            }
            if(type != undefined )
            {
                results = results.filter((prod)=> prod.type === type );
            }
            return z.array(ProductSchema).parse(results);
        }
    }
)