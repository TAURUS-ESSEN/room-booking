"use client";
import { ArrowUpRight } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { ReactNode, useEffect } from "react";
import { BookQuery } from "@rooms/types";
import { createBooking } from "@/features/bookings/actions";
import { useParams } from "next/navigation";
import SchowAvailableTime from "@/features/bookings/components/ShowAvailableTime";
import { getMaxBookingDuration } from "@/features/bookings/service";
import { useAvailableStartTimes } from "../useAvailableStartTimes";

type Props = {
  price: number;
};

export default function RoomBookingForm({ price }: Props) {
  const {
    register,
    reset,
    resetField,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<BookQuery>({ mode: "onTouched" });

  useEffect(() => {
    if (!isSubmitSuccessful) return;
    const timer = setTimeout(() => {
      reset(undefined, { keepValues: true });
    }, 5000);
    return () => clearTimeout(timer);
  }, [isSubmitSuccessful, reset]);

  const { id } = useParams<{ id: string }>();

  const [date, rawDuration, startTime] = useWatch({ control, name: ["date", "duration", "starts_at"] });
  const { availableStartTimes, clearAvailableStartTimes } = useAvailableStartTimes(id, errors.date ? undefined : date);
  const duration = Number(rawDuration);

  const maxDuration = getMaxBookingDuration(startTime, availableStartTimes);
  const totalPrice = Number(duration) * price;
  const endTime = startTime ? String(Number(startTime.slice(0, 2)) + Number(duration)).padStart(2, "0") + ":00" : "";

  const renderErrors = (name: keyof BookQuery): ReactNode | null => {
    const error = errors[name];
    if (error) return <div className="error">{error.message}</div>;
    return null;
  };

  const onSubmit = async (data: BookQuery) => {
    try {
      await createBooking(data, id);
      reset();
    } catch {
      setError("root.server", {
        type: "server",
        message: "Could not book this room. Please try again.",
      });
    }
  };

  const today = new Date().toISOString().split("T")[0];
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="room-booking-form">
        <div className="room-booking-field">
          <label htmlFor="booking-date">Date</label>
          <input
            id="booking-date"
            type="date"
            min={today}
            {...register("date", {
              required: "Date is required",
              onChange: () => {
                clearAvailableStartTimes();
                resetField("starts_at", { defaultValue: "" });
                resetField("duration", { defaultValue: "" });
              },
              validate: {
                notInPast: (date) => date >= today || "Choose today or a future date.",
                weekday: (date) => {
                  const day = new Date(`${date}T00:00:00Z`).getUTCDay();
                  return (day !== 0 && day !== 6) || "Closed on weekends.";
                },
              },
            })}
          />
          {renderErrors("date")}
          {availableStartTimes && availableStartTimes.length > 0 && (
            <div className="room-available-time"><SchowAvailableTime time={availableStartTimes} /></div>
          )}
          {availableStartTimes?.length === 0 && (
            <p className="room-booking-notice">No times available on this date. Choose another day.</p>
          )}
        </div>

        <div className="room-booking-time-fields">
          <div className="room-booking-field">
            <label htmlFor="booking-start-time">Start time</label>
            <select
              id="booking-start-time"
              {...register("starts_at", {
                required: "Start time is required",
                onChange: () => {
                  resetField("duration", { defaultValue: "" });
                },
              })}
              disabled={!date || Boolean(errors.date) || !availableStartTimes?.length}
            >
              <option value={""}>Select time</option>
              {availableStartTimes?.map((time) => (
                <option value={time} key={time}>
                  {time}
                </option>
              ))}
            </select>
            {renderErrors("starts_at")}
          </div>

          <div className="room-booking-field">
            <label htmlFor="booking-duration">Duration</label>
            <select id="booking-duration" {...register("duration", { required: "Select a duration" })} disabled={maxDuration === 0}>
              <option value="">Select duration</option>
              {Array.from({ length: maxDuration }).map((_, index) => (
                <option value={index + 1} key={index}>
                  {index + 1} {index === 0 ? "hour" : "hours"}
                </option>
              ))}
            </select>
            {renderErrors("duration")}
          </div>
        </div>
        {endTime && duration > 0 && (
          <p className="room-booking-end">Ends at {endTime} UTC</p>
        )}

        {startTime && duration > 0 && (
          <div className="room-booking-calculation">
            <span>
              €{price.toFixed(2)} × {duration} {duration === 1 ? "hour" : "hours"}
            </span>
            <span>€{totalPrice.toFixed(2)}</span>
          </div>
        )}

        <div className="room-booking-total">
          <strong>Total</strong>
          <strong>{startTime && duration > 0 ? `€${totalPrice.toFixed(2)}` : "—"}</strong>
        </div>
        <button type="submit" className="room-book-button" disabled={isSubmitting}>
          {isSubmitting ? "Booking..." : "Book room"}
          <ArrowUpRight size={20} aria-hidden="true" />
        </button>
        <p className="room-booking-note">All booking times are in UTC.</p>
        {errors.root?.server && <p className="error" role="alert">{errors.root.server.message}</p>}
        {isSubmitSuccessful && <p className="room-booking-success" role="status">Room booked successfully.</p>}
      </form>
    </div>
  );
}
