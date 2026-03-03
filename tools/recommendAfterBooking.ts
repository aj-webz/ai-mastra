import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { dogProducts, catProducts, ProductSchema, CatProductSchema } from "../products";
import { normalize } from "../lib/helper";

export const recommendAfterBooking = createTool({
  id: "recommendAfterBooking",
  description: "Recommend other products after a booking is confirmed. Call in parallel with confirmBooking.",
  inputSchema: z.object({
    excludeProduct: z.string().describe("Exact name of the product just booked"),
    petType: z.enum(["dog", "cat"]).optional(),
    type: z.enum(["dry", "wet", "raw", "treat"]).optional(),
  }),
  outputSchema: z.object({
    petType: z.string(),
    recommendations: z.union([z.array(ProductSchema), z.array(CatProductSchema)]),
  }),
  execute: async ({ excludeProduct, petType, type }) => {
    const needle = normalize(excludeProduct);
    let resolvedPetType: "dog" | "cat" = petType ?? "dog";

    if (!petType) {
      const foundInDog = dogProducts.some((p) => {
        const h = normalize(p.name);
        return h.includes(needle) || needle.includes(h);
      });
      resolvedPetType = foundInDog ? "dog" : "cat";
    }

    if (resolvedPetType === "dog") {
      const results = dogProducts
        .filter((p) => { const h = normalize(p.name); return !h.includes(needle) && !needle.includes(h); })
        .filter((p) => type === undefined || p.type === type)
        .slice(0, 3);
      return { petType: resolvedPetType, recommendations: z.array(ProductSchema).parse(results) };
    }

    const results = catProducts
      .filter((p) => { const h = normalize(p.name); return !h.includes(needle) && !needle.includes(h); })
      .filter((p) => type === undefined || p.type === type)
      .slice(0, 3);
    return { petType: resolvedPetType, recommendations: z.array(CatProductSchema).parse(results) };
  },
});