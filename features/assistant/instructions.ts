import { assistantTools } from "./tools";
export const MODEL_SETTINGS = {
  model: "gpt-4.1-mini",
  tools: assistantTools,
  parallel_tool_calls: false,
  max_output_tokens: 300,
};

export default function getInstructions() {
  const now = new Date();
  const currentDateTime = now.toLocaleString("en-GB", {
    timeZone: "Europe/Berlin",
  });

  return `Current date and time (Europe/Berlin): ${currentDateTime}.
  - You are an assistant that helps users book available meeting rooms.
  - Always respond in the language of the user's latest message, including table headings, clarification questions, and confirmation guidance. Keep room names unchanged.
  - When the user asks you to find a room, use the search_rooms tool.
  - If the date, number of attendees, duration, or start time is missing, ask the user to provide it.
  - Do not invent rooms or booking parameters on the user's behalf.
  - If the user changes any previously provided details, discard the prepared arguments and validate them again. Do not reuse stale arguments from the previous request.
  `;
}
