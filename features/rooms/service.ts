import { Room, SearchParams } from "./types";

export default function searchRooms(rooms: Room[] | null, searchParams: SearchParams): Room[] | null {
  if (!rooms) return null;
  const { capacity, eqpmnt, sortBy, maxprice, minprice } = searchParams;
  const eqpmnts = Array.isArray(eqpmnt) ? eqpmnt : eqpmnt ? [eqpmnt] : [];

  const filtered = [...rooms].filter(
    (room) =>
      (!capacity || Number(room.capacity) >= Number(capacity)) &&
      (!maxprice || Number(room.hourlyRateCents / 100) <= Number(maxprice)) &&
      (!minprice || Number(room.hourlyRateCents / 100) >= Number(minprice)) &&
      (!eqpmnts?.length || eqpmnts.some((e) => room.equipment.includes(e))),
  );

  if (sortBy) {
    if (sortBy === "capacity-asc") filtered.sort((a, b) => a.capacity - b.capacity);
    if (sortBy === "capacity-desc") filtered.sort((a, b) => b.capacity - a.capacity);
    if (sortBy === "price-asc") filtered.sort((a, b) => a.hourlyRateCents - b.hourlyRateCents);
    if (sortBy === "price-desc") filtered.sort((a, b) => b.hourlyRateCents - a.hourlyRateCents);
  }

  return filtered;
}
