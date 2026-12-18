"use client";

import React, { useState, useActionState, startTransition } from "react";
import askAssistantAction from "../action";
import { INITIAL_FORM_STATE, INITIAL_MESSAGE } from "../constants";
import type { FormState, Message } from "../types";
import Chat from "./Chat";
import { ArrowUp, LoaderCircle } from "lucide-react";

export default function AssistantForm() {
  const [textareaInput, setTextareaInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [state, formAction, isPending] = useActionState(async (previous: FormState, formData: FormData) => {
    const next = await askAssistantAction(previous, formData);
    const replies: Message[] = [];

    if (next.answer && next.previousId && next.previousId !== previous.previousId) {
      replies.push({ id: next.previousId, type: "text", text: next.answer, role: "assistant" });
    }
    const proposalId = next.bookingDraft.proposalId;
    if (proposalId && proposalId !== previous.bookingDraft.proposalId) {
      replies.push({ id: proposalId, type: "booking", bookingDraft: next.bookingDraft, role: "assistant" });
    }
    if (replies.length > 0) setMessages((messages) => [...messages, ...replies]);
    return next;
  }, INITIAL_FORM_STATE);

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    const message = formData.get("message");
    if (typeof message !== "string" || message.trim() === "") {
      e.preventDefault();
      return;
    }
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), type: "text", text: String(message), role: "user" }]);
    setTextareaInput("");
  };

  const onBooked = () => {
    const booking_created = new FormData();
    booking_created.set("intent", "booking_created");

    startTransition(() => {
      formAction(booking_created);
    });
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-auto">
        <Chat
          messages={messages}
          currentProposalId={state.bookingDraft.proposalId}
          onBooked={onBooked}
          isPending={isPending}
        />
      </div>

      <form action={formAction} onSubmit={onSubmit} className="assistant-composer">
        <div className="assistant-composer-box">
          <textarea
            name="message"
            value={textareaInput}
            onChange={(e) => setTextareaInput(e.currentTarget.value)}
            placeholder="Ask about a room..."
            aria-label="Message to room assistant"
            rows={2}
            className="assistant-composer-input"
          />

          <button
            type="submit"
            className="assistant-send"
            disabled={isPending || !textareaInput.trim()}
            aria-label={isPending ? "Sending message" : "Send message"}
          >
            {isPending ? (
              <LoaderCircle size={19} className="assistant-send-spinner" aria-hidden="true" />
            ) : (
              <ArrowUp size={19} aria-hidden="true" />
            )}
            <span>{isPending ? "Sending" : "Send"}</span>
          </button>
        </div>
        <p className="assistant-composer-note">Review and confirm before a room is booked.</p>
      </form>

      {state.error && <div className="error shrink-0">{state.error}</div>}
    </div>
  );
}
