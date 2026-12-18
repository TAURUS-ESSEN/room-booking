import { Room, roomsSchema, roomSchema, SearchParams } from "./types";
import { createClient } from "@supabase/server";

export const loadRooms = async (): Promise<Room[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("rooms").select("*");

  if (error) {
    throw new Error(`supabase load error ${error.details}`);
  }

  const validated = roomsSchema.safeParse(data);

  if (validated.error) {
    throw new Error("Invalid Room data");
  }
  return validated.data;
};

export const loadSearchedRooms = async (params: SearchParams): Promise<Room[]> => {
  const { date, starts_at, duration, capacity, maxprice, minprice } = params;
  const currentDate = new Date().toISOString().slice(0, 10);

  if (!date && !starts_at && !duration) {
    return loadRooms();
  }

  const hours = Number(duration);

  if (!date || !starts_at || !Number.isInteger(hours) || hours < 1) {
    throw new Error("Choose a date, start time and duration.");
  }

  if (currentDate > date) {
    throw new Error("Date in the past!");
  }

  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (day === 0 || day === 6) {
    throw new Error(`Closed on weekends.`);
  }
  const start = Date.parse(`${date}T${starts_at}:00Z`);
  const end = start + hours * 3_600_000;
  const opensAt = Date.parse(`${date}T08:00:00Z`);
  const closesAt = Date.parse(`${date}T18:00:00Z`);
  const maxPrice = maxprice == null || maxprice === "" ? null : Number(maxprice) * 100;
  const minPrice = minprice == null || minprice === "" ? null : Number(minprice) * 100;

  if (!Number.isFinite(start) || start < opensAt || end > closesAt) {
    throw new Error("Choose a time between 08:00 and 18:00 UTC.");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("search_available_rooms", {
    p_starts_at: new Date(start).toISOString(),
    p_ends_at: new Date(end).toISOString(),
    p_capacity: Number(capacity || 1),
    p_maxprice: maxPrice,
    p_minprice: minPrice,
  });

  if (error) {
    throw new Error(`supabase load error ${error.details}`);
  }

  const validated = roomsSchema.safeParse(data);

  if (validated.error) {
    throw new Error("Invalid Room data");
  }
  return validated.data;
};

export const loadRoomInfo = async (id: string): Promise<Room | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("rooms").select("*").eq("id", id).maybeSingle();
  if (error) {
    throw new Error(`supabase load error ${error.details}`);
  }
  if (data === null) return null;

  const validated = roomSchema.safeParse(data);

  if (!validated.success) {
    throw new Error("Invalid Room data");
  }

  return validated.data;
};

export default async function getRoomNames() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("rooms").select("name").eq("isActive", true);
  if (error) {
    throw new Error(`supabase load error ${error.details}`);
  }
  if (data === null) return null;

  return data.map((room) => room.name);
}
