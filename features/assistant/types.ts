import z from "zod";
import { SearchQuery, Room } from "../rooms/types";

export type Message =
  | {
      id: string;
      type: "text";
      text: string;
      role: "user" | "assistant";
    }
  | {
      id: string;
      type: "booking";
      bookingDraft: BookingDraft;
      role: "assistant";
    };

export const roomSearchSchema = z
  .object({
    date: z.iso.date(),
    starts_at: z.string().regex(/^(0[8-9]|1[0-7]):00$/),
    duration: z.number().int().min(1).max(10),
    capacity: z.number().int().min(1).max(12, "Max 12 persons"),
  })
  .superRefine((data, ctx) => {
    const start = Number(data.starts_at.split(":")[0]);
    const today = new Date().toISOString().slice(0, 10);
    const day = new Date(data.date).getUTCDay();

    if (start + data.duration > 18) {
      ctx.addIssue({
        code: "custom",
        message: "Booking must end no later than 18:00 UTC.",
        path: ["duration"],
      });
    }

    if (data.date < today) {
      ctx.addIssue({
        code: "custom",
        message: "Booking date cannot be in the past.",
        path: ["date"],
      });
    }

    if (day === 0 || day === 6) {
      ctx.addIssue({
        code: "custom",
        message: "Bookings are only allowed Monday to Friday.",
        path: ["date"],
      });
    }
  });

export type BookingData = z.infer<typeof roomSearchSchema>;

export type BookingDraft = {
  booking_data: SearchQuery | null;
  selected_room_id: string | null;
  founded_rooms: Room[] | null;
  proposalId: string | null;
};

export type FormState = {
  answer: null | string;
  error: null | string;
  previousId: null | string;
  bookingDraft: BookingDraft;
};
