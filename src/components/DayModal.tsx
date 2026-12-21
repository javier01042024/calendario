"use client";

import { useEffect, useState } from "react";
import { DayContent, TU_WHATSAPP } from "@/data/days";

interface Props {
  content: DayContent;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

export default function DayModal({ content, onClose, onPrev, onNext }: Props) {
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const wa = `https://wa.me/${TU_WHATSAPP}?text=${encodeURIComponent(
    `Quiero canjear mi vale del ${content.day} de diciembre: ${content.title}`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="animate-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal relative max-h-[88vh] w-full max-w-md overflow-y-auto rounded-3xl
          bg-[#f8eed4] text-stone-800 shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-amber-300/60"
      >
        <div className="relative bg-gradient-to-br from-red-800 to-red-950 px-5 pb-5 pt-6 text-center">
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full
              bg-black/25 text-amber-100 transition hover:bg-black/40"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <p className="text-[10px] uppercase tracking-[0.35em] text-amber-200/80">
            {content.day} de diciembre
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-amber-50">
            {content.title}
          </h2>
        </div>

        <div className="px-6 py-6 sm:px-8">
          {content.image && (
            <figure className="mx-auto mb-6 w-[78%] rotate-[-2deg] rounded-sm bg-white p-2.5 pb-8 shadow-xl">
              {imgOk ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={content.image}
                  alt={content.title}
                  onError={() => setImgOk(false)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="grid aspect-[4/3] w-full place-items-center bg-stone-200 text-sm text-stone-500">
                  Aquí va la foto
                </div>
              )}
              {content.caption && (
                <figcaption className="pt-2 text-center font-serif text-base italic text-stone-600">
                  {content.caption}
                </figcaption>
              )}
            </figure>
          )}

          {content.message.includes("\n") ? (
            <blockquote className="text-center">
              <span className="block font-display text-4xl leading-none text-amber-600/60">“</span>
              <p className="whitespace-pre-line font-serif text-lg italic leading-8 text-stone-700">
                {content.message}
              </p>
            </blockquote>
          ) : (
            <p className="text-center text-[15px] leading-7 text-stone-700">{content.message}</p>
          )}

          {content.voucher && (
            <div className="relative mt-6 rounded-2xl bg-gradient-to-br from-red-800 to-red-950 p-5 text-center text-amber-100 shadow-lg">
              <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#f8eed4]" />
              <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#f8eed4]" />
              <p className="text-[10px] uppercase tracking-[0.35em] text-amber-300">Vale</p>
              <div className="my-3 border-t border-dashed border-amber-300/40" />
              <p className="font-serif text-xl leading-7">{content.voucher}</p>
              <div className="my-3 border-t border-dashed border-amber-300/40" />
              <p className="text-xs text-amber-200/70">Sin vencimiento · Se canjea avisando</p>
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block rounded-full bg-amber-300 px-5 py-2 text-sm font-semibold
                  text-red-950 transition hover:bg-amber-200"
              >
                Canjear por WhatsApp
              </a>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-6 pb-5 sm:px-8">
          {onPrev ? (
            <button
              onClick={onPrev}
              className="flex items-center gap-1.5 rounded-full border border-amber-800/25 px-4 py-2
                text-sm text-amber-900 transition hover:bg-amber-900/10"
            >
              <Arrow dir="l" /> Anterior
            </button>
          ) : <span />}
          {onNext ? (
            <button
              onClick={onNext}
              className="flex items-center gap-1.5 rounded-full border border-amber-800/25 px-4 py-2
                text-sm text-amber-900 transition hover:bg-amber-900/10"
            >
              Siguiente <Arrow dir="r" />
            </button>
          ) : <span />}
        </div>
      </div>
    </div>
  );
}