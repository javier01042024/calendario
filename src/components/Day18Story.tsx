"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { book, CHAT, COVER, END, LETTER, SHOW_PLACEHOLDERS } from "@/data/story";

type Page =
  | { kind: "cover" }
  | { kind: "chat" }
  | { kind: "moment"; i: number }
  | { kind: "end" }
  | { kind: "letter"; i: number };

const pages: Page[] = [
  { kind: "cover" },
  { kind: "chat" },
  ...book.map((_, i) => ({ kind: "moment" as const, i })),
  { kind: "end" },
  ...LETTER.pages.map((_, i) => ({ kind: "letter" as const, i })),
];

const Star = ({ className = "h-3 w-3" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
  </svg>
);

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

/* ---------- Piezas ---------- */

function Spread({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="relative mx-auto h-full max-w-4xl overflow-y-auto rounded-2xl bg-[#f8eed4] text-stone-800 shadow-[0_30px_80px_rgba(0,0,0,0.55)] ring-1 ring-amber-300/60 md:overflow-hidden">
      <div className="grid md:h-full md:grid-cols-2 md:grid-rows-[minmax(0,1fr)]">
        <div className="flex flex-col p-6 md:overflow-y-auto md:p-8">
          <div className="my-auto">{left}</div>
        </div>
        <div className="flex flex-col p-6 md:overflow-y-auto md:border-l md:border-stone-400/30 md:p-8">
          <div className="my-auto">{right}</div>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/10 to-transparent md:block"
      />
    </div>
  );
}

function TextBlock({
  chapter,
  date,
  title,
  paragraphs,
}: {
  chapter?: string;
  date: string;
  title: string;
  paragraphs: string[];
}) {
  return (
    <div>
      {chapter && (
        <p className="mb-3 font-display text-lg font-semibold italic text-red-900">{chapter}</p>
      )}
      <p className="text-[11px] uppercase tracking-[0.25em] text-red-900/70">{date}</p>
      <h2 className="mt-1 font-display text-2xl font-semibold leading-tight text-red-950">
        {title}
      </h2>
      <div className="my-4 h-px w-16 bg-red-900/30" />
      {paragraphs.map((p, i) => (
        <p key={i} className="mb-4 text-[15px] leading-7 text-stone-700">
          {p}
        </p>
      ))}
    </div>
  );
}

function Photo({ src, tilt, onZoom }: { src: string; tilt: number; onZoom: (s: string) => void }) {
  const [failed, setFailed] = useState(false);
  const name = src.split("/").pop() ?? "";

  if (failed) {
    if (!SHOW_PLACEHOLDERS) return null;
    return (
      <div className="grid aspect-[4/3] w-[85%] place-items-center rounded-sm border border-dashed border-stone-400 bg-stone-200/60 text-sm text-stone-500">
        Foto {name}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onZoom(src)}
      style={{ transform: `rotate(${tilt}deg)` }}
      className="w-[85%] rounded-sm bg-white p-2 pb-6 shadow-xl transition hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        onError={() => setFailed(true)}
        className="aspect-[4/3] w-full object-cover"
      />
    </button>
  );
}

function Chat() {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [replay, setReplay] = useState(0);
  const total = CHAT.messages.length;

  useEffect(() => {
    const timers: number[] = [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.push(window.setTimeout(() => setShown(total), 0));
      return () => timers.forEach((id) => clearTimeout(id));
    }
    timers.push(
      window.setTimeout(() => {
        setShown(0);
        setTyping(false);
      }, 0)
    );
    let t = 700;
    CHAT.messages.forEach((_, i) => {
      timers.push(window.setTimeout(() => setTyping(true), t));
      t += 1400;
      timers.push(
        window.setTimeout(() => {
          setTyping(false);
          setShown(i + 1);
        }, t)
      );
      t += 900;
    });
    return () => timers.forEach((id) => clearTimeout(id));
  }, [replay, total]);

  const typingFrom = CHAT.messages[shown]?.from;

  return (
    <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl bg-[#0b2c24] shadow-xl ring-1 ring-black/20">
      <div className="flex items-center gap-3 bg-[#06201a] px-4 py-3 text-amber-50">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-amber-300 font-display text-sm font-semibold text-red-950">
          {CHAT.contact[0]}
        </span>
        <div>
          <p className="text-sm font-semibold leading-none">{CHAT.contact}</p>
          <p className="mt-1 text-[10px] text-amber-100/60">{CHAT.date}</p>
        </div>
      </div>

      <div className="flex min-h-[220px] flex-col gap-2 p-4">
        {CHAT.messages.slice(0, shown).map((m, i) => (
          <div
            key={i}
            className={`animate-card max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-5 ${
              m.from === "me"
                ? "self-end rounded-br-sm bg-red-800 text-amber-50"
                : "self-start rounded-bl-sm bg-[#f8eed4] text-stone-800"
            }`}
          >
            {m.text}
          </div>
        ))}
        {typing && shown < total && (
          <div
            className={`flex gap-1 rounded-2xl px-3.5 py-3 ${
              typingFrom === "me"
                ? "self-end bg-red-800/70"
                : "self-start bg-[#f8eed4]/80"
            }`}
          >
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-stone-500"
                style={{ animationDelay: `${d * 0.15}s` }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="px-4 pb-3 text-center">
        <button
          onClick={() => setReplay((r) => r + 1)}
          className="text-[11px] uppercase tracking-[0.2em] text-amber-200/70 transition hover:text-amber-100"
        >
          Ver otra vez
        </button>
      </div>
    </div>
  );
}

/* ---------- Libro ---------- */

export default function Day18Story({ onClose }: { onClose: () => void }) {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [zoom, setZoom] = useState<string | null>(null);
  const touchX = useRef<number | null>(null);
  const last = pages.length - 1;

  const go = (n: number) => {
    if (n < 0 || n > last || n === page) return;
    setDir(n > page ? "next" : "prev");
    setPage(n);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoom) setZoom(null);
        else onClose();
      }
      if (zoom) return;
      if (e.key === "ArrowRight") go(page + 1);
      if (e.key === "ArrowLeft") go(page - 1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, zoom, onClose]);

  const current = pages[page];

  const renderPage = () => {
    switch (current.kind) {
      case "cover":
        return (
          <div className="flex h-full overflow-y-auto">
            <div className="m-auto max-w-md px-4 py-8 text-center">
              <p className="text-[11px] uppercase tracking-[0.45em] text-amber-200/70">
                {COVER.kicker}
              </p>
              <h1 className="text-gold mt-4 font-display text-4xl font-bold leading-tight md:text-6xl">
                {COVER.title}
              </h1>
              <div className="mx-auto my-6 flex items-center justify-center gap-3 text-amber-200/60">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/60" />
                <Star className="h-2.5 w-2.5" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/60" />
              </div>
              <p className="font-serif text-xl italic leading-8 text-rose-100/90">{COVER.text}</p>
            </div>
          </div>
        );

      case "chat":
        return (
          <Spread
            left={<Chat />}
            right={
              <TextBlock
                chapter={CHAT.chapter}
                date={CHAT.date}
                title={CHAT.title}
                paragraphs={CHAT.text}
              />
            }
          />
        );

      case "moment": {
        const m = book[current.i];
        return (
          <Spread
            left={
              m.files.length > 0 ? (
                <div className="flex flex-col items-center gap-5">
                  {m.files.map((src, i) => (
                    <Photo key={src} src={src} tilt={i % 2 === 0 ? -2 : 2} onZoom={setZoom} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center py-8 text-center text-red-900/60">
                  <Star className="h-5 w-5" />
                  <p className="mt-4 font-display text-2xl italic">{m.date}</p>
                </div>
              )
            }
            right={
              <TextBlock
                chapter={m.chapter}
                date={m.date}
                title={m.title}
                paragraphs={m.message}
              />
            }
          />
        );
      }

      case "end":
        return (
          <div className="flex h-full overflow-y-auto">
            <div className="m-auto max-w-md px-4 py-8 text-center">
              <h2 className="text-gold font-display text-4xl font-bold">{END.title}</h2>
              <div className="mx-auto my-6 flex items-center justify-center gap-3 text-amber-200/60">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/60" />
                <Star className="h-2.5 w-2.5" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/60" />
              </div>
              {END.paragraphs.map((p, i) => (
                <p key={i} className="mb-5 font-serif text-xl italic leading-8 text-rose-100/90">
                  {p}
                </p>
              ))}
            </div>
          </div>
        );

      case "letter": {
        const l = LETTER.pages[current.i];
        const isLast = current.i === LETTER.pages.length - 1;
        return (
          <div className="flex h-full overflow-y-auto">
            <article className="m-auto w-full max-w-2xl rounded-2xl bg-[#f8eed4] px-6 py-9 text-stone-800 shadow-[0_30px_80px_rgba(0,0,0,0.55)] ring-1 ring-amber-300/60 sm:px-12">
              <h2 className="text-center font-display text-3xl font-semibold text-red-900">
                {l.title}
              </h2>
              <div className="mx-auto my-5 h-px w-20 bg-red-900/30" />
              {l.paragraphs.map((p, i) => (
                <p key={i} className="mb-5 font-serif text-lg leading-8 text-stone-700">
                  {p}
                </p>
              ))}
              {isLast && (
                <p className="mt-8 text-right font-display text-xl italic text-red-900">
                  {LETTER.signature}
                </p>
              )}
            </article>
          </div>
        );
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="animate-overlay fixed inset-0 z-50 flex flex-col text-[#fdf6e3]"
      style={{
        background:
          "radial-gradient(900px 500px at 50% -5%, rgba(232,194,106,0.18), transparent 60%), radial-gradient(700px 500px at 100% 100%, rgba(153,27,27,0.35), transparent 60%), linear-gradient(180deg, #04201a 0%, #06281f 50%, #2a0b0e 100%)",
      }}
    >
      <header className="flex items-center justify-between px-4 py-3">
        <span className="text-[11px] uppercase tracking-[0.3em] text-amber-200/70">
          Nuestra historia
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[11px] tracking-widest text-amber-100/60">
            {page + 1} / {pages.length}
          </span>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="grid h-8 w-8 place-items-center rounded-full bg-black/30 text-amber-100 transition hover:bg-black/50"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </header>

      <div className="mx-4 h-0.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-amber-200 transition-all duration-500"
          style={{ width: `${((page + 1) / pages.length) * 100}%` }}
        />
      </div>

      <main
        className="min-h-0 flex-1 px-3 py-3 md:px-6"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const diff = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(diff) > 60) go(diff < 0 ? page + 1 : page - 1);
        }}
      >
        <div key={page} className={`h-full ${dir === "next" ? "book-next" : "book-prev"}`}>
          {renderPage()}
        </div>
      </main>

      <footer className="flex items-center justify-between gap-3 px-4 pb-4 pt-1">
        <button
          onClick={() => go(page - 1)}
          disabled={page === 0}
          className="flex items-center gap-1.5 rounded-full border border-amber-200/30 px-5 py-2.5 text-sm text-amber-100 transition hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <Arrow dir="l" /> Anterior
        </button>
        {page === last ? (
          <button
            onClick={onClose}
            className="rounded-full bg-gradient-to-r from-amber-400 to-amber-200 px-5 py-2.5 text-sm font-semibold text-red-950 transition hover:scale-105"
          >
            Cerrar el libro
          </button>
        ) : (
          <button
            onClick={() => go(page + 1)}
            className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-200 px-5 py-2.5 text-sm font-semibold text-red-950 transition hover:scale-105"
          >
            {page === 0 ? "Empezar" : "Siguiente"} <Arrow dir="r" />
          </button>
        )}
      </footer>

      {zoom && (
        <div
          onClick={() => setZoom(null)}
          className="animate-overlay fixed inset-0 z-[60] grid cursor-zoom-out place-items-center bg-black/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoom} alt="" className="max-h-full max-w-full rounded-lg object-contain" />
        </div>
      )}
    </div>
  );
}