import { START_TIME } from "@rooms/constants";
import { BookingInterval, BookingWithRoom } from "./types";

export function normalizeDate(date: string): string {
  return new Date(date).toLocaleString("de-DE", {
    timeStyle: "short",
    timeZone: "UTC",
  });
}
export function calculateDuration(startTime: string, endTime: string): number {
  return (new Date(endTime).getTime() - new Date(startTime).getTime()) / 3_600_000;
}

export function getAvailableStartTimes(date: string, busyIntervals: BookingInterval[]): string[] {
  const freeTimes = START_TIME.filter((time) => {
    const slotStart = Date.parse(`${date}T${time}:00Z`);
    const slotEnd = slotStart + 60 * 60 * 1000;

    return !busyIntervals.some(
      (booking) => Date.parse(booking.starts_at) < slotEnd && Date.parse(booking.ends_at) > slotStart,
    );
  });
  return freeTimes;
}

export function getMaxBookingDuration(startTime: string | undefined, availableStartTimes: string[] | null): number {
  const startIndex = START_TIME.findIndex((time) => time === startTime);
  if (startIndex === -1 || !availableStartTimes) return 0;

  let hours = 0;

  for (const time of START_TIME.slice(startIndex)) {
    if (!availableStartTimes.includes(time)) break;
    hours += 1;
  }

  return hours;
}

export function getFilteredBookings(bookings: BookingWithRoom[], filter: string): BookingWithRoom[] {
  const now = new Date().toISOString();
  if (filter === "cancelled") return bookings.filter((b) => b.status === "cancelled");
  if (filter === "past") return bookings.filter((b) => b.starts_at < now);
  return bookings.filter((b) => b.starts_at > now && b.status === "confirmed");
}
