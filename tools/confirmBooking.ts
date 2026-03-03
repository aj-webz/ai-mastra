import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { bookings } from "../lib/state";

export const confirmBooking = createTool({
    id:"confirmBooking",
    description: "Confirm booking that was just created",
    inputSchema: z.object({
    bookingId: z.string().describe("The booking ID e.g. BK-0001"),
    }),
      outputSchema: z.union([
      z.object({
      confirmed: z.boolean(),
      bookingId: z.string(),
      product: z.string(),
      total: z.number(),
      message: z.string(),
      }),
      z.object({ error: z.string() }),
     ]),
     requireApproval: true,
       execute: async ({ bookingId }) => {

        const booking = bookings.find((b) => b.bookingId === bookingId);
         if (!booking) return { error: `Booking ${bookingId} not found.` };
        return {
            confirmed: true,
      bookingId: booking.bookingId,
      product: booking.product,
      total: booking.total,
      message: `Booking ${bookingId} confirmed successfully.`,
    };
  },

})