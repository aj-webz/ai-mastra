import { z } from "zod";

export const BookingSchema = z.object({
  bookingId: z.string(),
  product: z.string(),
  type: z.enum(["dry", "wet", "raw", "treat"]),
  weight: z.string(),
  unitPrice: z.number(),
  quantity: z.number(),
  total: z.number(),
  createdAt: z.string(),
});

export type Booking = z.infer<typeof BookingSchema>;

export const bookings: Booking[] = [];
export let bookingCounter = 1;
export const incrementCounter = () => bookingCounter++;