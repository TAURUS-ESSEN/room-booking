"use client";
import { BookQuery, Room } from "@/features/rooms/types";
import { BookingDraft } from "../types";
import { useActionState } from "react";
import { createBooking } from "@/features/bookings/actions";

type Props = {
  bookingDraft: BookingDraft;
  onBooked: () => void;
  currentProposalId: string | null;
};

export default function BookingForm({ bookingDraft, currentProposalId, onBooked }: Props) {
  const room: Room | undefined = bookingDraft?.founded_rooms?.find((r) => r.id === bookingDraft.selected_room_id);

  const onConfirm = async () => {
    if (bookingDraft.proposalId === null || bookingDraft.proposalId !== currentProposalId) {
      return { error: "This proposal is no longer active.", success: false };
    }
    if (!room || !bookingDraft.booking_data) {
      return { error: "Booking details are missing." };
    }

    const data: BookQuery = {
      date: bookingDraft.booking_data?.date,
      starts_at: bookingDraft.booking_data?.starts_at,
      duration: bookingDraft.booking_data?.duration,
    };

    try {
      await createBooking(data, room.id);
      onBooked();
      return { error: null, success: true };
    } catch (error) {
      if (error instanceof Error) return { error: error.message };
      else return { error: "unknown error", success: false };
    }
  };

  const [state, formAction, isPending] = useActionState(onConfirm, { error: null, success: false });

  if (!room || !bookingDraft.booking_data) return null;

  const price = (room.hourlyRateCents / 100) * Number(bookingDraft?.booking_data?.duration);
  const isOutdated = bookingDraft.proposalId !== currentProposalId;
  return (
  <form
    action={formAction}
    className="rounded-xl border border-stone-200 bg-white p-4"
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs text-stone-500">Room booking</p>
        <h3 className="mt-1 text-lg font-semibold text-stone-900">
          {room.name}
        </h3>
      </div>

      <div className="text-right">
        <p className="text-lg font-semibold tabular-nums text-stone-900">
          €{price.toFixed(2)}
        </p>
        <p className="text-xs text-stone-500">
          Total · {bookingDraft.booking_data.duration} h
        </p>
      </div>
    </div>

    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-y border-stone-100 py-3 text-sm text-stone-700">
      <span>{bookingDraft.booking_data.date}</span>
      <span>{bookingDraft.booking_data.starts_at} UTC</span>
      <span>{bookingDraft.booking_data.capacity} guests</span>
    </div>

    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs text-stone-500">
        {state.success
          ? "Booking confirmed"
          : isOutdated
            ? "Proposal expired"
            : "Review before confirming"}
      </p>

      <button
        type="submit"
        disabled={isPending || state.success || isOutdated}
        className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {state.success
          ? "Booked"
          : isPending
            ? "Booking..."
            : "Confirm booking"}
      </button>
    </div>

    {state.error && (
      <p role="alert" className="mt-3 text-sm text-red-600">
        {state.error}
      </p>
    )}
  </form>
);
}
