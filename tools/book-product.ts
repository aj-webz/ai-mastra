import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { dogProducts, catProducts, ProductSchema, CatProductSchema } from "../products";
import type { Product, CatProduct } from "../products";
import { BookingSchema, bookings, incrementCounter } from "../lib/state";
import { normalize } from "../lib/helper";

export const bookProduct = createTool({
  id: "bookProduct",
  description: "Book a product. Call ONLY when you have both product name AND quantity.",
  inputSchema: z.object({
    productName: z.string().describe("Product name as shown in the list"),
    petType: z.enum(["dog", "cat"]).optional(),
    quantity: z.number().min(1).describe("Number of units the user wants to order"),
  }),
  outputSchema: z.union([
    BookingSchema.extend({ petType: z.string() }),
    z.object({ error: z.string() }),
  ]),
  execute: async ({ productName, petType, quantity }) => {
   
    const needle = normalize(productName);
    const searchDog = petType === undefined || petType === "dog";
    const searchCat = petType === undefined || petType === "cat";

    let product: Product | CatProduct | undefined;
    let resolvedPetType: "dog" | "cat" = "dog";

    if (searchDog) {
      product = dogProducts.find((p) => {
        const h = normalize(p.name);
        return h.includes(needle) || needle.includes(h);
      });
      if (product) resolvedPetType = "dog";
    }

    if (!product && searchCat) {
      product = catProducts.find((p) => {
        const h = normalize(p.name);
        return h.includes(needle) || needle.includes(h);
      });
      if (product) resolvedPetType = "cat";
    }

    if (!product) {
      return { error: `"${productName}" not found. Please use the exact product name from the catalog.` };
    }

    const total = +(product.price * quantity).toFixed(2);
    const booking = BookingSchema.parse({
      bookingId: `BK-${String(incrementCounter()).padStart(4, "0")}`,
      product: product.name,
      type: product.type,
      weight: product.weight,
      unitPrice: product.price,
      quantity,
      total,
      createdAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    });

    bookings.push(booking);
    return { ...booking, petType: resolvedPetType };
  },
});