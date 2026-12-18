"use server";
import OpenAI from "openai";
import askAssistant from "./service";
import { BookingDraft, FormState } from "./types";
import { INITIAL_FORM_STATE } from "./constants";

export default async function askAssistantAction(state: FormState, formData: FormData): Promise<FormState> {
  const isBookingCreated = formData.get("intent") === "booking_created";

  const message = isBookingCreated
    ? "The application has successfully created the booking."
    : formData.get("message");

  const bookingDraft = isBookingCreated ? INITIAL_FORM_STATE.bookingDraft : state.bookingDraft;

  if (typeof message !== "string" || message.trim() === "") return { ...state, error: "Message required." };

  let answer: {
    response: OpenAI.Responses.Response;
    bookingDraft: BookingDraft;
  };

  try {
    answer = await askAssistant(message, state.previousId, bookingDraft, !isBookingCreated);
    return {
      ...state,
      previousId: answer.response.id,
      bookingDraft: {
        selected_room_id: answer.bookingDraft.selected_room_id,
        founded_rooms: answer.bookingDraft.founded_rooms,
        booking_data: answer.bookingDraft.booking_data,
        proposalId: answer.bookingDraft.proposalId,
      },
      answer: answer.response.output_text,
      error: null,
    };
  } catch (error) {
    if (isBookingCreated) {
      return {
        ...state,
        bookingDraft: INITIAL_FORM_STATE.bookingDraft,
        answer: null,
        error: "Booking created successfully, but the assistant could not respond.",
      };
    }
    if (error instanceof Error) return { ...state, error: error.message };
    else return { ...state, error: "unknown error" };
  }
}
