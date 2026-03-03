import { createWorkflow, createStep } from "@mastra/core/workflows";
import { z } from "zod";
import { dogProducts, catProducts, ProductSchema, CatProductSchema } from "../products";
import type { Product, CatProduct } from "../products";
import { BookingSchema, bookings, incrementCounter } from "../lib/state";
import { normalize } from "../lib/helper";


const bookProductStep = createStep({
  id: "bookProductStep",
  inputSchema: z.object({
    productName: z.string(),
    petType: z.enum(["dog", "cat"]).optional(),
    quantity: z.number().min(1),
  }),
  outputSchema: z.union([
    BookingSchema.extend({ petType: z.enum(["dog", "cat"]) }),
    z.object({ error: z.string() }),
  ]),
  execute: async ({ inputData }) => {
    const { productName, petType, quantity } = inputData;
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
      return {
        error: `"${productName}" not found. Please use the exact product name from the catalog.`,
      };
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



const confirmAndRecommendStep = createStep({
  id: "confirmAndRecommendStep",
  inputSchema: z.union([
    BookingSchema.extend({ petType: z.enum(["dog", "cat"]) }),
    z.object({ error: z.string() }),
  ]),
  outputSchema: z.object({
    status: z.enum(["confirmed", "failed"]),
    bookingId: z.string().optional(),
    product: z.string().optional(),
    type: z.enum(["dry", "wet", "raw", "treat"]).optional(),
    weight: z.string().optional(),
    unitPrice: z.number().optional(),
    quantity: z.number().optional(),
    total: z.number().optional(),
    createdAt: z.string().optional(),
    recommendations: z.array(z.union([ProductSchema, CatProductSchema])).optional(),
    error: z.string().optional(),
  }),
  execute: async ({ inputData }) => {
    if ("error" in inputData) {
      return { status: "failed" as const, error: inputData.error };
    }

    const needle = normalize(inputData.product);
    const recommendations =
      inputData.petType === "dog"
        ? dogProducts
            .filter((p) => { const h = normalize(p.name); return !h.includes(needle) && !needle.includes(h); })
            .slice(0, 3)
        : catProducts
            .filter((p) => { const h = normalize(p.name); return !h.includes(needle) && !needle.includes(h); })
            .slice(0, 3);

    return {
      status: "confirmed" as const,
      bookingId: inputData.bookingId,
      product: inputData.product,
      type: inputData.type,
      weight: inputData.weight,
      unitPrice: inputData.unitPrice,
      quantity: inputData.quantity,
      total: inputData.total,
      createdAt: inputData.createdAt,
      recommendations,
    };
  },
});



export const bookingWorkflow = createWorkflow({
  id: "bookingWorkflow",
  inputSchema: z.object({
    productName: z.string(),
    petType: z.enum(["dog", "cat"]).optional(),
    quantity: z.number().min(1),
  }),
  outputSchema: z.object({
    status: z.enum(["confirmed", "failed"]),
    bookingId: z.string().optional(),
    product: z.string().optional(),
    type: z.enum(["dry", "wet", "raw", "treat"]).optional(),
    weight: z.string().optional(),
    unitPrice: z.number().optional(),
    quantity: z.number().optional(),
    total: z.number().optional(),
    createdAt: z.string().optional(),
    recommendations: z.array(z.union([ProductSchema, CatProductSchema])).optional(),
    error: z.string().optional(),
  }),
})
  .then(bookProductStep)
  .then(confirmAndRecommendStep);

bookingWorkflow.commit();