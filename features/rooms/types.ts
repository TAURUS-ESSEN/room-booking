import z from "zod";
import { ROOMS_EQUIPMENT, SORT_BY_DICTIONARY } from "./constants";

export type Equipment = keyof typeof ROOMS_EQUIPMENT;

export const roomSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  capacity: z.number(),
  equipment: z.array(z.string()),
  images: z.array(z.string()),
  hourlyRateCents: z.number(),
  isActive: z.boolean(),
});

export const roomsSchema = z.array(roomSchema);
export type Room = z.infer<typeof roomSchema>;

export type SearchQuery = {
  date: string;
  starts_at: string;
  duration: string;
  capacity: string;
};

export type BookQuery = Omit<SearchQuery, "capacity">;
export type BookQueryToSave = Omit<BookQuery, "duration" | "date"> & {
  room_id: string;
  user_id: string;
  ends_at: string;
  total_price_cents: number;
  status: "confirmed" | "cancelled";
};

export type SortBy = keyof typeof SORT_BY_DICTIONARY;
export type SearchParams = {
  date?: string;
  starts_at?: string;
  duration?: string;
  capacity?: string;
  eqpmnt?: string[];
  sortBy?: SortBy;
  maxprice?: string;
  minprice?: string;
};
