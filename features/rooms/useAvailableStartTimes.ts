import { useEffect, useState } from "react";
import { checkBookingsByData } from "@/features/bookings/actions";
import { getAvailableStartTimes } from "@/features/bookings/service";

export function useAvailableStartTimes(roomId: string, date?: string) {
  const [slots, setSlots] = useState<{ roomId: string; date: string; times: string[] } | null>(null);

  useEffect(() => {
    if (!date) return;

    let ignore = false;

    async function loadSlots(selectedDate: string) {
      try {
        const busyIntervals = await checkBookingsByData(roomId, selectedDate);

        if (!ignore) {
          setSlots({ roomId, date: selectedDate, times: getAvailableStartTimes(selectedDate, busyIntervals) });
        }
      } catch (error) {
        if (!ignore) console.error("Error loading bookings", error);
      }
    }

    void loadSlots(date);

    return () => {
      ignore = true;
    };
  }, [roomId, date]);

  return {
    availableStartTimes: slots && slots.roomId === roomId && slots.date === date ? slots.times : null,
    clearAvailableStartTimes: () => setSlots(null),
  };
}
