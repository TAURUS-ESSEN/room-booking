import { FormState, Message } from "./types";

export const INITIAL_MESSAGE: Message = {
  id: crypto.randomUUID(),
  type: "text",
  text: "Hi, I'm your room-booking assistant. Tell me the date, start time, booking duration, and number of attendees. We're open from 08:00 to 18:00 UTC on weekdays.",
  role: "assistant",
};

export const INITIAL_FORM_STATE: FormState = {
  answer: null,
  error: null,
  previousId: null,
  bookingDraft: {
    booking_data: null,
    selected_room_id: null,
    founded_rooms: null,
    proposalId: null,
  },
};

export const maxRequest = 5;
