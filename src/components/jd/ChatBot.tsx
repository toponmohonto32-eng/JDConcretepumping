"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  Phone,
  Trash2,
  Bot,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const QUICK_ACTIONS = [
  "What services do you offer?",
  "How much does concrete pumping cost?",
  "What areas do you serve?",
  "Do you offer emergency service?",
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavStore((s) => s.navigate);

  // Generate session ID on first render
  useEffect(() => {
    setSessionId(`chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Welcome message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content:
            "Hi there! I'm JD, your concrete pumping assistant. I can help you learn about our services, get pricing info, or guide you to a free estimate. How can I help you today?",
          timestamp: new Date(),
        },
      ]);
    }
  }, [isOpen, messages.length]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      const userMsg: Message = {
        id: `user_${Date.now()}`,
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text.trim(),
            sessionId,
          }),
        });

        const data = await res.json();

        if (data.success) {
          setSessionId(data.sessionId);
          const aiMsg: Message = {
            id: `ai_${Date.now()}`,
            role: "assistant",
            content: data.response,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, aiMsg]);
        } else {
          const errMsg: Message = {
            id: `err_${Date.now()}`,
            role: "assistant",
            content:
              data.error ||
              "Sorry, something went wrong. Please try again or call us at (626) 926-7987.",
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, errMsg]);
        }
      } catch {
        const errMsg: Message = {
          id: `err_${Date.now()}`,
          role: "assistant",
          content:
            "Connection error. Please check your connection and try again, or call (626) 926-7987.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errMsg]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, sessionId]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = async () => {
    try {
      await fetch(`/api/chat?sessionId=${sessionId}`, { method: "DELETE" });
    } catch {
      // ignore
    }
    setMessages([]);
    setSessionId(`chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
      {/* Chat Toggle Button - Desktop */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-[60] hidden size-16 items-center justify-center rounded-full bg-jd-red shadow-xl shadow-jd-red/30 transition-transform hover:scale-110 lg:flex"
            aria-label="Open chat assistant"
          >
            <MessageSquare className="size-7 text-white" />
            <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-green-500">
              <span className="size-2 rounded-full bg-white animate-ping" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Toggle Button - Mobile (show only when FloatingCTA is hidden) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 right-4 z-[60] flex size-14 items-center justify-center rounded-full bg-jd-red shadow-lg shadow-jd-red/30 transition-transform hover:scale-110 lg:hidden"
            aria-label="Open chat assistant"
          >
            <MessageSquare className="size-6 text-white" />
            <span className="absolute -top-1 -right-1 flex size-3.5 items-center justify-center rounded-full bg-green-500">
              <span className="size-1.5 rounded-full bg-white animate-ping" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-[60] flex h-[520px] w-[380px] flex-col overflow-hidden rounded-2xl border border-jd-grey-light bg-white shadow-2xl sm:h-[560px] sm:w-[400px] lg:bottom-6 lg:right-6"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between bg-jd-black px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-jd-red">
                  <Bot className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">JD Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-green-500" />
                    <span className="text-xs text-white/60">Online now</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClear}
                  className="flex size-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Clear chat"
                  title="Clear chat"
                >
                  <Trash2 className="size-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex size-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close chat"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto bg-jd-grey-lighter/50 px-4 py-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {/* Avatar */}
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                        msg.role === "user"
                          ? "bg-jd-red"
                          : "bg-jd-black"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <User className="size-4 text-white" />
                      ) : (
                        <Bot className="size-4 text-white" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                        msg.role === "user"
                          ? "rounded-br-md bg-jd-red text-white"
                          : "rounded-bl-md border border-jd-grey-light bg-white text-jd-black"
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">
                        {msg.content}
                      </p>
                      <p
                        className={`mt-1 text-[10px] ${
                          msg.role === "user"
                            ? "text-white/50"
                            : "text-jd-grey"
                        }`}
                      >
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isLoading && (
                  <div className="flex gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-jd-black">
                      <Bot className="size-4 text-white" />
                    </div>
                    <div className="rounded-2xl rounded-bl-md border border-jd-grey-light bg-white px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2 animate-bounce rounded-full bg-jd-grey" style={{ animationDelay: "0ms" }} />
                        <span className="size-2 animate-bounce rounded-full bg-jd-grey" style={{ animationDelay: "150ms" }} />
                        <span className="size-2 animate-bounce rounded-full bg-jd-grey" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Quick Actions (only when few messages) */}
            {messages.length <= 2 && !isLoading && (
              <div className="shrink-0 border-t border-jd-grey-light/50 bg-white px-4 py-2">
                <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-jd-grey">
                  Quick questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action}
                      onClick={() => sendMessage(action)}
                      className="rounded-full border border-jd-grey-light bg-jd-grey-lighter px-3 py-1.5 text-xs font-medium text-jd-grey-dark transition-all hover:border-jd-red hover:bg-jd-red/5 hover:text-jd-red"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="shrink-0 border-t border-jd-grey-light bg-white p-3">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  disabled={isLoading}
                  className="flex-1 rounded-xl border border-jd-grey-light bg-jd-grey-lighter/50 px-4 py-2.5 text-sm text-jd-black placeholder-jd-grey outline-none transition-colors focus:border-jd-red focus:bg-white disabled:opacity-50"
                />
                <Button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  size="sm"
                  className="flex size-10 items-center justify-center rounded-xl bg-jd-red p-0 text-white hover:bg-jd-red-dark disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}
                </Button>
              </form>

              {/* Bottom actions */}
              <div className="mt-2 flex items-center justify-between">
                <a
                  href="tel:+16269267987"
                  className="flex items-center gap-1.5 text-xs font-medium text-jd-grey transition-colors hover:text-jd-red"
                >
                  <Phone className="size-3" />
                  (626) 926-7987
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    navigate("contact");
                  }}
                  className="text-xs font-medium text-jd-red transition-colors hover:text-jd-red-dark"
                >
                  Get a Free Estimate →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
