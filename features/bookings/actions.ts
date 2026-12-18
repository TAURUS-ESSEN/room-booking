"use server";
import { BookQuery, BookQueryToSave } from "../rooms/types";
import { createClient } from "@/lib/supabase/server";
import { BookingInterval, newBookingSchema, CancelBookingState } from "./types";
import { revalidatePath } from "next/cache";
import { PostgrestError } from "@supabase/supabase-js";

export const createBooking = async (bookQuery: BookQuery, room_id: string) => {
  const supabase = await createClient();
  const { data, error: authError } = await supabase.auth.getClaims();
  const claims = !authError ? data?.claims : null;

  if (!claims) {
    throw new Error("UNAUTHORIZED");
  }

  if (!bookQuery || room_id === undefined) return;
  const starts_at = bookQuery.date + "T" + bookQuery.starts_at + ":00Z";
  const endTime = Number(bookQuery.starts_at.slice(0, 2)) + Number(bookQuery.duration);
  const ends_at = bookQuery.date + "T" + endTime + ":00:00Z";

  const { data: room, error: roomPriceQueryError } = await supabase
    .from("rooms")
    .select("hourlyRateCents")
    .eq("id", room_id)
    .maybeSingle();

  if (roomPriceQueryError || room === null) {
    throw new Error("ROOM OR PRICE NOT FOUND");
  }

  const total_price_cents = room.hourlyRateCents * Number(bookQuery.duration);

  const booking: BookQueryToSave = {
    room_id,
    user_id: claims.sub,
    starts_at,
    ends_at,
    total_price_cents,
    status: "confirmed",
  };

  const validated = newBookingSchema.safeParse(booking);

  if (!validated.success) {
    throw new Error("INVALID BOOKING DATA");
  }
  const { error } = await supabase.from("bookings").insert(validated.data);

  if (error) {
    throw new Error(`supabase insert error ${error.message}`);
  }
  revalidatePath("/", "layout");
};

export const cancelBookingAction = async (
  _previousState: CancelBookingState,
  formData: FormData,
): Promise<CancelBookingState> => {
  const id = formData.get("id");
  if (typeof id !== "string" || !id.trim()) {
    return { error: "Invalid booking ID" };
  }

  const supabase = await createClient();
  try {
    const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id);
    if (error) {
      throw new Error(`${error.message} `);
    }
  } catch (error) {
    if (error instanceof Error) return { error: `Failed to cancel booking ${error.message}` };
  }

  revalidatePath("/mybookings");
  return { error: null };
};

export const showNumberMyActiveBookings = async (): Promise<number> => {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { data, error } = await supabase.from("bookings").select("*").eq("status", "confirmed").gt('starts_at', now);
  if (error) {
    throw new Error("Error by calculating bookings");
  }
  return data.length;
};

export const checkBookingsByData = async (id: string, date: string): Promise<BookingInterval[]> => {
  const supabase = await createClient();

  const {
    data,
    error,
  }: {
    data: BookingInterval[] | null;
    error: PostgrestError | null;
  } = await supabase.rpc("get_room_busy_intervals", {
    p_room_id: id,
    p_date: date,
  });

  if (error) {
    throw new Error(`supabase load bookings by data error ${error.details}`);
  }

  return data ?? [];
};
