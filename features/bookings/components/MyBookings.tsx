import CancelBookingButton from "./CancelBookingButton";
import { loadMyBookings } from "../queries";
import { BookingWithRoom } from "../types";
import { normalizeDate, calculateDuration, getFilteredBookings } from "../service";
import { ArrowUpRight, Building2 } from "lucide-react";
import Link from "next/link";
import "./my-bookings.css";
import Image from "next/image";
import FilterMyBookings from "./FilterMyBookings";

type Props = {
  searchParams: Promise<{
    bookings: "cancelled" | "active" | "past";
  }>;
};

export default async function MyBookings({ searchParams }: Props) {
  let data: BookingWithRoom[] = [];
  let filtered: BookingWithRoom[] = [];
  let loadError = false;
  const { bookings } = await searchParams;

  try {
    data = await loadMyBookings();
    filtered = getFilteredBookings(data, bookings);
  } catch (error) {
    console.error(error);
    loadError = true;
  }

  const now = new Date().getTime();

  return (
    <main className="my-bookings">
      <header className="bookings-heading">
        <div>
          <h1>My bookings</h1>
          <p>Your meetings, all in one place.</p>
        </div>
        <Link href="/rooms" className="bookings-explore">
          Explore rooms <ArrowUpRight size={23} aria-hidden="true" />
        </Link>
      </header>
      <div>
        <FilterMyBookings />
      </div>
      <p className="bookings-timezone">All times in UTC</p>

      {loadError ? (
        <p className="bookings-message" role="alert">
          Could not load your bookings. Please try again.
        </p>
      ) : filtered.length === 0 ? (
        <div className="bookings-message">
          <h2>No bookings yet</h2>
          <p>Find a room and choose a time for your next meeting.</p>
          <Link href="/rooms">
            Explore rooms <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <table className="bookings-table">
          <caption className="sr-only">Your room bookings. All dates and times are in UTC.</caption>
          <thead>
            <tr>
              <th scope="col">Room</th>
              <th scope="col">Date &amp; time</th>
              <th scope="col">Duration</th>
              <th scope="col">Total</th>
              <th scope="col">Status</th>
              <th scope="col">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((booking) => {
              const duration = calculateDuration(booking.starts_at, booking.ends_at);
              const isPast = Date.parse(booking.ends_at) <= now;
              const isConfirmed = booking.status === "confirmed";

              return (
                <tr key={booking.id} className={isPast ? "booking-past" : undefined}>
                  <td className="booking-room-cell">
                    <div className="booking-room">
                      <div className="booking-image-placeholder">
                        {booking.room?.images[0] ? (
                          <Image
                            src={booking.room.images[0]}
                            alt={booking.room.name}
                            fill
                            sizes="(max-width: 640px) 120px, (max-width: 900px) 140px, (max-width: 1150px) 120px, (max-width: 1526px) 19vw, 290px"
                            className="booking-room-image"
                          />
                        ) : (
                          <>
                            <Building2 size={36} strokeWidth={1} aria-hidden="true" />
                            <span>Room photo</span>
                          </>
                        )}
                      </div>
                      <div>
                        <Link href={`/rooms/${booking.room_id}`} className="booking-room-name">
                          {booking.room?.name ?? "Room unavailable"}
                          <ArrowUpRight size={23} aria-hidden="true" />
                        </Link>
                        {booking.room && <p>Up to {booking.room.capacity} people</p>}
                      </div>
                    </div>
                  </td>
                  <td data-label="Date & time" className="booking-date">
                    <strong>
                      {new Date(booking.starts_at).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </strong>
                    <span>
                      {normalizeDate(booking.starts_at)}–{normalizeDate(booking.ends_at)}
                    </span>
                  </td>
                  <td data-label="Duration">
                    {duration} {duration === 1 ? "hour" : "hours"}
                  </td>
                  <td data-label="Total" className="booking-price">
                    €{(booking.total_price_cents / 100).toFixed(2)}
                  </td>
                  <td data-label="Status">
                    <span className={`booking-status ${isConfirmed ? "booking-confirmed" : "booking-cancelled"}`}>
                      {isConfirmed ? "Confirmed" : "Cancelled"}
                    </span>
                  </td>
                  <td className="booking-actions">
                    {isConfirmed && Date.parse(booking.starts_at) > now && <CancelBookingButton id={booking.id} />}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <p className="bookings-help">
        Need a different time? Cancel your booking and choose a new slot.{" "}
        <Link href="/rooms">
          Explore rooms <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </p>
    </main>
  );
}
