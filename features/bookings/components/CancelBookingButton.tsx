"use client";
import { useActionState } from "react";
import { cancelBookingAction } from "../actions";

type Props = {
  id: string;
};

export default function CancelBookingButton({ id }: Props) {
  const [cancelState, cancelAction, isCancelling] = useActionState(cancelBookingAction, { error: null });

  return (
    <>
      <form action={cancelAction}>
        <input type="hidden" name="id" value={id} />
        <button type="submit" disabled={isCancelling} className="booking-cancel-button">
          {isCancelling ? "Cancelling..." : "Cancel booking"}
        </button>
        {cancelState.error && <p className="booking-cancel-error" role="alert">{cancelState.error}</p>}
      </form>
    </>
  );
}
