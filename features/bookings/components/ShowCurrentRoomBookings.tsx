import type { Booking } from "@bookings/types";
import { normalizeDate } from "@bookings/service";
import { loadMyBookingsByRoom } from "@bookings/queries";

type Props = {
  id: string;
};
export default async function ShowCurrentRoomBooking({ id }: Props) {
  let data: Booking[] = [];

  try {
    data = await loadMyBookingsByRoom(id);
  } catch {
    return <div className="error">Failed to loading bookingss</div>;
  }
  if (data.length === 0) return null;

  return (
    <>
      <section className="p-2 border">
        <h2>Your upcoming bookings for this room:</h2>
        {data.map((booking) => {
          return (
            <div key={booking.id}>
              <span>
                {new Date(booking.starts_at).toLocaleString("de-DE", {
                  dateStyle: "short",
                  timeZone: "UTC",
                })}
              </span>
              <span>
                {normalizeDate(booking.starts_at)} {normalizeDate(booking.ends_at)}
              </span>
            </div>
          );
        })}
      </section>
    </>
  );
}
