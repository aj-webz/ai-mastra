import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { dogProducts, catProducts, ProductSchema, CatProductSchema } from "../products";
import type { Product, CatProduct } from "../products";


export const recommendedProducts = createTool({
  id: "recommendProducts",
  description: "Recommend products based on pet type, budget, food type, and cat age.",
  inputSchema: z.object({
    petType: z.enum(["dog", "cat"]),
    maxPrice: z.number().optional(),
    type: z.enum(["dry", "wet", "raw", "treat"]).optional(),
    age: z.enum(["adult", "small", "both"]).optional().describe("Only for cats"),
  }),
   outputSchema: z.object({
    petType: z.string(),
    products: z.union([z.array(ProductSchema), z.array(CatProductSchema)]),
   }),
   execute: async({petType, maxPrice,type,age}) =>
   {
     if (petType === "dog") {
      let results: Product[] = dogProducts;
      if (maxPrice !== undefined) {

      results = results.filter((p) => p.price <= maxPrice);
    
    }
      if (type !== undefined) { 
        
        results = results.filter((p) => p.type === type);
    }
      return { petType, products: z.array(ProductSchema).parse(results.slice(0, 5)) };
    }

    let results: CatProduct[] = catProducts;
    if (age !== undefined) { 
        results = results.filter((p) => p.age === age || p.age === "both");
    }
    if (maxPrice !== undefined) { 
        results = results.filter((p) => p.price <= maxPrice);
    }
    if (type !== undefined) {
        results = results.filter((p) => p.type === type); 
    }
    return { petType, products: z.array(CatProductSchema).parse(results.slice(0, 5)) };
   }
})