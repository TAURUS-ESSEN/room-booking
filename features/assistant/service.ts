"use server";
import OpenAI from "openai";
import getInstructions, { MODEL_SETTINGS } from "./instructions";
import { BookingDraft, roomSearchSchema } from "./types";
import { loadSearchedRooms } from "../rooms/queries";
import { maxRequest } from "./constants";
import { SearchQuery, Room } from "../rooms/types";

export default async function askAssistant(
  message: string,
  previousId: string | null,
  bookingDraft: BookingDraft,
  allowTools: boolean,
): Promise<{
  response: OpenAI.Responses.Response;
  bookingDraft: BookingDraft;
}> {
  let counter = 0;

  const openai = new OpenAI();
  const toolChoice = allowTools ? "auto" : "none";

  async function createResponse(request: OpenAI.Responses.ResponseCreateParamsNonStreaming) {
    let response = await openai.responses.create(request);
    if (response.status === "incomplete" && response.incomplete_details?.reason === "max_output_tokens") {
      response = await openai.responses.create({ ...request, max_output_tokens: 800 });
    }
    if (response.status === "incomplete") {
      throw new Error("The assistant could not complete its response. Please try again.");
    }
    return response;
  }

  let response = await createResponse({
    ...MODEL_SETTINGS,
    input: message,
    previous_response_id: previousId,
    tool_choice: toolChoice,
    instructions: allowTools
      ? getInstructions()
      : "Briefly acknowledge the booking confirmation from the application. Reply in the language the person used in the preceding conversation. Do not invent booking details.",
  });

  let booking_data: SearchQuery | null = bookingDraft.booking_data ?? null;
  let founded_rooms: Room[] = bookingDraft.founded_rooms ? bookingDraft.founded_rooms : [];
  let selected_room_id: string | null = bookingDraft.selected_room_id ?? null;
  let proposalId: string | null = bookingDraft.proposalId ?? null;

  while (true) {
    const results = [];

    for (const item of response.output) {
      if (item.type !== "function_call") continue;
      let result;

      if (item.name === "search_rooms") {
        const args = JSON.parse(item.arguments);
        const { data, success, error } = roomSearchSchema.safeParse(args);

        if (!success) {
          result = error.message;
        } else {
          const validated = {
            ...data,
            duration: String(data.duration),
            capacity: String(data.capacity),
          };
          booking_data = validated;

          result = await loadSearchedRooms(validated);
          founded_rooms = result;
          selected_room_id = null;
          proposalId = null;
        }
      }

      if (item.name === "select_room") {
        const { name: selectedRoom } = JSON.parse(item.arguments);
        const room: Room | undefined = founded_rooms.find((r) => r.name === selectedRoom);
        if (!room) {
          throw new Error(`Room ${selectedRoom} not found`);
        }
        selected_room_id = room.id;
        proposalId = crypto.randomUUID();
        result = `Room selected: ${room.id}`;
      }

      const query: OpenAI.Responses.ResponseInputItem = {
        type: "function_call_output",
        call_id: item.call_id,
        output: JSON.stringify(result),
      };
      results.push(query);
    }

    if (results.length === 0)
      return { response, bookingDraft: { booking_data, founded_rooms, selected_room_id, proposalId } };

    if (counter >= maxRequest) {
      throw new Error("max request");
    }

    response = await createResponse({
      ...MODEL_SETTINGS,
      tool_choice: toolChoice,
      previous_response_id: response.id,
      input: results,
      instructions: `${getInstructions()} Display the available rooms in a clear, readable table. Show each room's hourly price in euros. After the list, ask the user to enter the name of the room they want to book. When the user selects a room, explain that the final price will be calculated and the booking must be confirmed.`,
    });
    counter++;
  }
}
