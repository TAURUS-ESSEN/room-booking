import { Message } from "../types";
import "../style.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import BookingForm from "./BookingForm";
import { Bot } from "lucide-react";

type Props = {
  messages: Message[];
  onBooked: () => void;
  currentProposalId: string | null;
  isPending: boolean;
};

export default function Chat({ messages, currentProposalId, onBooked, isPending }: Props) {
  return (
    <section className="assistant-thread" role="log" aria-label="Conversation with room assistant" aria-relevant="additions">
      {messages.map((m) => (
        <div key={m.id}>
          {m.type === "text" && m.role === "user" && (
            <div className="assistant-user-row">
              <p className="assistant-message-author">You</p>
              <div className="userMessage">{m.text}</div>
            </div>
          )}

          {m.type === "text" && m.role === "assistant" && (
            <div className="assistant-response">
              <span className="assistant-message-avatar" aria-hidden="true">
                <Bot size={18} strokeWidth={1.7} />
              </span>
              <div className="assistant-response-body">
                <p className="assistant-message-author">Room assistant</p>
                <div className="assistantMessage">
                  <div className="assistant-markdown">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
          )}

          {m.type === "booking" && (
            <div className="assistant-booking-message">
              <p className="assistant-message-author">Review your booking</p>
              <BookingForm bookingDraft={m.bookingDraft} onBooked={onBooked} currentProposalId={currentProposalId} />
            </div>
          )}
        </div>
      ))}

      {isPending && (
        <div className="assistant-response">
          <span className="assistant-message-avatar" aria-hidden="true">
            <Bot size={18} strokeWidth={1.7} />
          </span>
          <div className="assistant-response-body">
            <p className="assistant-message-author">Room assistant</p>
            <div className="assistant-thinking" role="status">
              <span className="assistant-thinking-dots" aria-hidden="true"><span /><span /><span /></span>
              <span className="sr-only">Room assistant is working.</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
