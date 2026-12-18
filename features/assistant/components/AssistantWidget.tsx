"use client";

import { useState } from "react";
import { ArrowUpRight, Bot, MessageCircle, Minus, Sparkles, X } from "lucide-react";
import AssistantForm from "./AssistantForm";
import "../assistant-widget.css";

export default function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const openAssistant = () => {
    setHasInteracted(true);
    setIsOpen(true);
  };

  return (
    <>
      {!isOpen && (
        <div className="assistant-launcher-wrap">
          {!hasInteracted && (
            <div className="assistant-invite">
              <button
                type="button"
                className="assistant-invite-dismiss"
                aria-label="Dismiss assistant introduction"
                onClick={() => setHasInteracted(true)}
              >
                <X size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="assistant-invite-open"
                onClick={openAssistant}
                aria-controls="assistant-panel"
                aria-expanded={isOpen}
              >
                <span className="assistant-invite-eyebrow">
                  <Sparkles size={14} aria-hidden="true" />
                  AI room finder
                </span>
                <strong>Need a room?</strong>
                <span className="assistant-invite-description">
                  Tell me when and for how many people. I&apos;ll find the right space.
                </span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={openAssistant}
            aria-expanded={isOpen}
            aria-controls="assistant-panel"
            className={`assistant-launcher${hasInteracted ? "" : " assistant-launcher-attention"}`}
          >
            <span className="assistant-launcher-icon">
              <MessageCircle size={23} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="assistant-launcher-copy">
              <span>Room assistant</span>
              <strong>Find a room with AI</strong>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}

      <aside
        id="assistant-panel"
        hidden={!isOpen}
        aria-labelledby="assistant-heading"
        className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl border-l border-stone-200 bg-stone-50 shadow-2xl"
      >
        <header className="assistant-panel-header">
          <div className="assistant-panel-identity">
            <span className="assistant-panel-avatar" aria-hidden="true">
              <Bot size={23} strokeWidth={1.7} />
            </span>
            <div>
              <h2 id="assistant-heading">Room assistant</h2>
              <p>AI help with finding and booking rooms</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="assistant-panel-minimize"
            aria-label="Minimize room assistant"
          >
            <Minus size={19} aria-hidden="true" />
            <span>Minimize</span>
          </button>
        </header>

        <div className="h-[calc(100dvh-5rem)] overflow-hidden p-4">
          <AssistantForm />
        </div>
      </aside>
    </>
  );
}
