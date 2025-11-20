import { ChatPanel } from "../components/chat-panel";
import { products } from "../data/products";

const featured = products.slice(0, 3);
const trending = products.slice(3, 7);

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col gap-12 bg-gradient-to-br from-zinc-100 via-white to-emerald-50 px-6 pb-16 pt-10 text-zinc-900 sm:px-12 lg:px-20">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 lg:flex-row">
        <div className="flex w-full flex-col justify-between gap-10 lg:w-[40%]">
          <section className="flex flex-col gap-6">
            <span className="inline-flex w-max items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              iChat Commerce
            </span>
            <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl">
              Meet the e-commerce iChat bot that curates products like your
              favorite stylist.
            </h1>
            <p className="max-w-lg text-base text-zinc-600">
              Ask anything — a budget, a vibe, or a specific need — and get
              tailored recommendations with real-time availability, ratings, and
              feature breakdowns. Designed for teams launching conversational
              storefronts on autopilot.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                <span>Live product catalog sync</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                <span>Instant personalization</span>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-zinc-200 bg-white px-6 py-6 shadow-lg">
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-500">
              Trending signals
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {trending.map((product) => (
                <li
                  key={product.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-transparent px-3 py-3 transition hover:border-zinc-200"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">
                      {product.name}
                    </p>
                    <p className="text-xs text-zinc-500">{product.category}</p>
                  </div>
                  <div className="flex flex-col items-end text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900">
                      ${product.price}
                    </span>
                    <span>{product.rating.toFixed(1)}★</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex w-full flex-col gap-8 lg:w-[60%]">
          <ChatPanel />
          <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg">
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-semibold text-zinc-900">
                Featured drops
              </h2>
              <p className="text-sm text-zinc-500">
                A rotating selection curated by iChat to spark the conversation.
              </p>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
                    {product.category}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-zinc-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-zinc-600">
                    {product.description}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-zinc-500">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between text-sm font-semibold text-zinc-900">
                    <span>${product.price}</span>
                    <span>{product.stock} in stock</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
