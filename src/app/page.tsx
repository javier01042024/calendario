"use client";

import { useEffect, useState } from "react";
import Garland from "@/components/Garland";
import Ambient from "@/components/Ambient";
import DayCard from "@/components/DayCard";
import DayModal from "@/components/DayModal";
import Day18Story from "@/components/Day18Story";
import { days, DayContent, SU_NOMBRE, TU_NOMBRE } from "@/data/days";
import { STORY_DAY } from "@/data/story";
import { isUnlocked, unlockTime, YEAR, TOTAL_DAYS } from "@/lib/unlock";

const STORAGE_KEY = "adviento-abiertos";

export default function Home() {
  const [selected, setSelected] = useState<DayContent | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [opened, setOpened] = useState<number[]>([]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    const initialId = setTimeout(() => {
      setNow(new Date());
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setOpened(JSON.parse(raw));
      } catch {}
    }, 0);
    return () => {
      clearInterval(id);
      clearTimeout(initialId);
    };
  }, []);

  if (!now) return null;

  const available = days.filter((d) => isUnlocked(d.day, now));
  const lastDay = available.length > 0 ? Math.max(...available.map((d) => d.day)) : null;
  const today =
    lastDay && (lastDay === TOTAL_DAYS || now < unlockTime(lastDay + 1)) ? lastDay : null;
  const todayContent = available.find((d) => d.day === today) ?? null;
  const msToStart = unlockTime(1).getTime() - now.getTime();
  const daysToStart = msToStart > 0 ? Math.ceil(msToStart / 86400000) : 0;
  const seenCount = opened.filter((n) => available.some((d) => d.day === n)).length;

  const open = (c: DayContent) => {
    setSelected(c);
    if (!opened.includes(c.day)) {
      const updated = [...opened, c.day];
      setOpened(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
    }
  };

  const idx = selected ? available.findIndex((d) => d.day === selected.day) : -1;
  const prev = idx > 0 ? available[idx - 1] : null;
  const next = idx >= 0 && idx < available.length - 1 ? available[idx + 1] : null;

  return (
    <main className="relative min-h-screen overflow-x-hidden px-4 pb-12 pt-20 md:pt-24">
      <Ambient />
      <Garland />

      <div className="relative z-10 mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/70">
            Diciembre {YEAR}
          </p>
          <h1 className="text-gold mt-2 font-display text-3xl font-bold leading-tight md:text-5xl">
            Calendario de Adviento
          </h1>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3 text-amber-200/60">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/60" />
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/60" />
          </div>
          <p className="mt-3 font-serif text-lg italic text-rose-100/90 md:text-xl">
            Veinticuatro días para {SU_NOMBRE}
          </p>

          <div className="mx-auto mt-5 max-w-xs">
            {daysToStart > 0 ? (
              <p className="rounded-full border border-amber-200/20 bg-white/5 px-4 py-1.5 text-xs text-amber-100 backdrop-blur">
                Faltan {daysToStart} {daysToStart === 1 ? "día" : "días"} para empezar
              </p>
            ) : (
              <>
                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-200 to-amber-400 transition-all duration-700"
                    style={{ width: `${(available.length / TOTAL_DAYS) * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-amber-100/70">
                  {today ? `Hoy es ${today} de diciembre · ` : ""}
                  {seenCount} de {available.length} abiertos
                </p>
              </>
            )}
          </div>

          {todayContent && (
            <button
              onClick={() => open(todayContent)}
              className="mt-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-200 px-5 py-2 text-xs
                font-semibold uppercase tracking-[0.15em] text-red-950 shadow-lg shadow-amber-500/20
                transition hover:scale-105"
            >
              Abrir el regalo de hoy
            </button>
          )}
        </header>

        <section className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:gap-3">
          {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((n, i) => {
            const content = days.find((d) => d.day === n);
            return (
              <DayCard
                key={n}
                day={n}
                index={i}
                unlocked={isUnlocked(n, now)}
                hasContent={!!content}
                isToday={n === today}
                seen={opened.includes(n)}
                special={!!content?.image || n === STORY_DAY}
                onOpen={() => content && open(content)}
              />
            );
          })}
        </section>

        <footer className="mt-10 text-center">
          <div className="mx-auto mb-3 h-px w-32 bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />
          <p className="font-serif text-base italic text-amber-100/70">
            Hecho con cariño por {TU_NOMBRE}
          </p>
        </footer>
      </div>

      {selected &&
        (selected.day === STORY_DAY ? (
          <Day18Story key={selected.day} onClose={() => setSelected(null)} />
        ) : (
          <DayModal
            key={selected.day}
            content={selected}
            onClose={() => setSelected(null)}
            onPrev={prev ? () => open(prev) : undefined}
            onNext={next ? () => open(next) : undefined}
          />
        ))}
    </main>
  );
}