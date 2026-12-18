"use server";
import { createClient } from "@/lib/supabase/server";
import { Booking, BookingWithRoom } from "./types";
import { PostgrestError } from "@supabase/supabase-js";

export const loadMyBookings = async (): Promise<BookingWithRoom[]> => {
  const supabase = await createClient();
  const {
    data,
    error,
  }: {
    data: BookingWithRoom[] | null;
    error: PostgrestError | null;
  } = await supabase.from("bookings").select("*, room:rooms(name, capacity, images)").order("starts_at", { ascending: true });

  if (error) {
    throw new Error(`supabase load mybookings error ${error.details}`);
  }

  return data ?? [];
};

export const loadMyBookingsByRoom = async (id: string): Promise<Booking[]> => {
  if (!id) return [];
  const now = new Date().toISOString();
  const supabase = await createClient();
  const {
    data,
    error,
  }: {
    data: Booking[] | null;
    error: PostgrestError | null;
  } = await supabase
    .from("bookings")
    .select("*")
    .eq("room_id", id)
    .eq("status", "confirmed")
    .gt("starts_at", now)
    .order("starts_at", { ascending: true });

  if (error) {
    throw new Error(`Error by loading current bookings ${error.details}`);
  }
  return data ?? [];
};
