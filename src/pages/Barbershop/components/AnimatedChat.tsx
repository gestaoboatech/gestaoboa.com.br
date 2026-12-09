import React, { useEffect, useRef, useState } from "react";
import {
  WAChatMockup,
  WAChatHeader,
  WAChatBody,
  WABubble,
  WAChatFooter,
} from "../styles";

export interface ChatMessage {
  from: "bot" | "user";
  content: React.ReactNode;
  badge?: string;
  time: string;
}

interface AnimatedChatProps {
  title: string;
  tag?: string;
  messages: ChatMessage[];
}

const DoubleCheckIcon = () => (
  <svg viewBox="0 0 16 11" fill="none" aria-hidden="true">
    <path
      d="M11.071.653a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-2.405-2.272a.463.463 0 0 0-.336-.146.47.47 0 0 0-.343.146l-.311.31a.445.445 0 0 0-.14.337c0 .136.047.25.14.343l2.996 2.996a.724.724 0 0 0 .501.203.697.697 0 0 0 .546-.266l6.646-8.417a.497.497 0 0 0 .108-.299.441.441 0 0 0-.19-.374l-.337-.273zm3.621 0a.457.457 0 0 0-.304-.102.493.493 0 0 0-.381.178l-6.19 7.636-1.2-1.134-.63.776 1.497 1.497a.724.724 0 0 0 .501.203.697.697 0 0 0 .546-.266l6.646-8.417a.497.497 0 0 0 .108-.299.441.441 0 0 0-.19-.374l-.303-.273z"
      fill="currentColor"
    />
  </svg>
);

const AnimatedChat: React.FC<AnimatedChatProps> = ({ title, tag, messages }) => {
  const [visible, setVisible] = useState(0);
  const [typing, setTyping] = useState(false);
  const [userDraft, setUserDraft] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respeita quem prefere menos movimento: mostra a conversa completa, sem loop.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(messages.length);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const run = async () => {
      while (!cancelled) {
        setVisible(0);
        setTyping(false);
        setUserDraft("");
        await wait(800);
        for (let i = 0; i < messages.length; i++) {
          if (cancelled) return;
          const msg = messages[i];
          if (msg.from === "bot") {
            setTyping(true);
            await wait(1250);
            if (cancelled) return;
            setTyping(false);
            setVisible(i + 1);
            await wait(750);
          } else {
            const plain = typeof msg.content === "string" ? msg.content : "digitando...";
            setUserDraft(plain.slice(0, Math.min(plain.length, 28)));
            await wait(650);
            if (cancelled) return;
            setUserDraft("");
            setVisible(i + 1);
            await wait(550);
          }
        }
        await wait(4200);
      }
    };
    run();

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [messages]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [visible, typing]);

  const nextIsBot = visible < messages.length && messages[visible].from === "bot";

  return (
    <WAChatMockup>
      <div className="phone-notch" />
      <div className="phone-screen" style={{ background: "#0b141a" }}>
        <WAChatHeader>
          <span className="back-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </span>
          <div className="avatar">GB</div>
          <div className="info">
            <strong>{title}</strong>
            <span>
              {typing && nextIsBot ? (
                <span style={{ color: "#00a884", fontWeight: 500 }}>digitando...</span>
              ) : (
                "online"
              )}
            </span>
          </div>
          <div className="header-actions" aria-hidden="true">
            {tag && <span className="bot-tag">{tag}</span>}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="12" cy="19" r="2" />
            </svg>
          </div>
        </WAChatHeader>

        <WAChatBody
          ref={bodyRef}
          style={{ height: 400, overflowY: "auto", scrollbarWidth: "none" }}
        >
          <div className="wa-date-pill">Hoje</div>
          {messages.slice(0, visible).map((m, i) => (
            <WABubble key={i} $outgoing={m.from === "user"}>
              {m.badge && <span className="bubble-badge">{m.badge}</span>}
              <div>{m.content}</div>
              <div className="time">
                <span>{m.time}</span>
                {m.from === "user" && <DoubleCheckIcon />}
              </div>
            </WABubble>
          ))}
          {typing && nextIsBot && (
            <WABubble>
              <div className="wa-typing-dots" aria-label="Digitando">
                <span />
                <span />
                <span />
              </div>
            </WABubble>
          )}
        </WAChatBody>

        <WAChatFooter aria-hidden="true">
          <div className="wa-input-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
            {userDraft ? (
              <span className="draft-text">{userDraft}</span>
            ) : (
              <span className="placeholder">Mensagem</span>
            )}
          </div>
          <div className="wa-mic-btn">
            {userDraft ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              </svg>
            )}
          </div>
        </WAChatFooter>
      </div>
    </WAChatMockup>
  );
};

export default AnimatedChat;
