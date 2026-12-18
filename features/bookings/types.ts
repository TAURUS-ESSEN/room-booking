import z from "zod";

export const newBookingSchema = z.object({
  room_id: z.string(),
  user_id: z.string(),
  starts_at: z.string(),
  ends_at: z.string(),
  total_price_cents: z.number().int().nonnegative(),
  status: z.literal("confirmed").default("confirmed"),
});

export const bookingSchemaFromApi = newBookingSchema.and(z.object({ id: z.string() }));
export type Booking = z.infer<typeof bookingSchemaFromApi>;

export type BookingWithRoom = Omit<Booking, "status"> & {
  status: "confirmed" | "cancelled";
  room: { name: string; capacity: number; images: string[] } | null;
};

export type BookingInterval = {
  starts_at: string;
  ends_at: string;
};

export type CancelBookingState = {
  error: string | null;
};
