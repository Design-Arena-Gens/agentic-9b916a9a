"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { generateBotReply } from "@/lib/chat-engine";
import type { Product } from "@/data/products";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedProducts?: Product[];
};

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 10);
};

const quickPrompts = [
  "Show me smart home gadgets under $150",
  "I need a cozy gift for a friend",
  "What fitness tech do you recommend?",
  "Suggest tech accessories for a home office",
];

const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-5 py-3 text-sm leading-6 sm:max-w-[70%] ${
          isUser
            ? "bg-black text-white shadow-lg"
            : "bg-zinc-100 text-zinc-900 shadow-sm"
        }`}
      >
        {message.content.split("\n").map((paragraph, index) => (
          <p key={`${message.id}-${index}`} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};

const SuggestedProducts = ({ products }: { products: Product[] }) => {
  if (!products.length) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {products.map((product) => (
        <div
          key={product.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="relative h-40 w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div>
              <h3 className="text-base font-semibold text-zinc-900">
                {product.name}
              </h3>
              <p className="text-sm text-zinc-500">{product.category}</p>
            </div>
            <p className="text-sm text-zinc-600">{product.description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-zinc-900">
              <span>${product.price}</span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                {product.rating.toFixed(1)}★
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const useChatMessages = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey there! I’m iChat — your personal commerce co-pilot. Tell me what you’re shopping for and I’ll curate options that fit your vibe, budget, and wishlist.",
    },
  ]);

  const askBot = (prompt: string) => {
    const userMessage: Message = {
      id: createId(),
      role: "user",
      content: prompt,
    };

    const reply = generateBotReply(prompt);

    const botMessage: Message = {
      id: createId(),
      role: "assistant",
      content: reply.text,
      suggestedProducts: reply.suggestedProducts,
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
  };

  return { messages, askBot };
};

export const ChatPanel = () => {
  const [input, setInput] = useState("");
  const { askBot, messages } = useChatMessages();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const lastMessage = useMemo(
    () => messages[messages.length - 1],
    [messages],
  );

  const handlePrompt = (prompt: string) => {
    setInput("");
    askBot(prompt);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;
    handlePrompt(input.trim());
  };

  useEffect(() => {
    containerRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <section className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl backdrop-blur-lg">
      <header className="flex items-center justify-between border-b border-zinc-200 px-6 py-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
            iChat
          </p>
          <h2 className="text-xl font-semibold text-zinc-900">
            Conversational commerce concierge
          </h2>
        </div>
        <div className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700">
          Live
        </div>
      </header>
      <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <div key={message.id} className="flex flex-col gap-3">
              <MessageBubble message={message} />
              {message.role === "assistant" &&
                message.suggestedProducts &&
                message.suggestedProducts.length > 0 && (
                  <SuggestedProducts products={message.suggestedProducts} />
                )}
            </div>
          ))}
          <div ref={containerRef} />
        </div>
      </div>
      <div className="border-t border-zinc-200 px-6 py-5 sm:px-8">
        <div className="mb-4 flex flex-wrap gap-2">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-600 transition hover:border-zinc-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
              onClick={() => handlePrompt(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 focus-within:border-black focus-within:bg-white"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask for a product, budget, or vibe…"
            className="flex-1 border-none bg-transparent text-sm outline-none placeholder:text-zinc-400"
            aria-label="Type your shopping request"
          />
          <button
            type="submit"
            className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black"
          >
            Send
          </button>
        </form>
        {lastMessage?.role === "assistant" &&
          lastMessage.suggestedProducts &&
          lastMessage.suggestedProducts.length > 0 && (
            <p className="mt-3 text-xs text-zinc-400">
              Tap a quick prompt to keep refining your recommendations.
            </p>
          )}
      </div>
    </section>
  );
};
