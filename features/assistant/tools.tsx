import OpenAI from "openai";

export const assistantTools: OpenAI.Responses.Tool[] = [
  {
    type: "function",
    name: "search_rooms",
    description:
      "Use this tool when the user asks you to find a meeting room matching their requirements. The date, start time, duration, and number of attendees are required.",
    parameters: {
      type: "object",
      properties: {
        date: {
          type: "string",
          description: "Booking date in YYYY-MM-DD format.",
        },
        starts_at: {
          type: "string",
          description: "Start time in HH:mm format, in UTC, from 08:00 to 17:00.",
        },
        duration: {
          type: "integer",
          description: "Booking duration in hours, from 1 to 10.",
        },
        capacity: {
          type: "integer",
          description: "Number of attendees, from 2 to 12.",
        },
      },
      required: ["date", "starts_at", "duration", "capacity"],
      additionalProperties: false,
    },
    strict: true,
  },
  {
    type: "function",
    name: "select_room",
    description:
      "Use this tool when the user explicitly selects a room and the search_rooms tool has already been used.",
    parameters: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Name of the selected room.",
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    strict: true,
  },
];
