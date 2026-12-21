"use client";

interface Props {
  day: number;
  unlocked: boolean;
  hasContent: boolean;
  isToday: boolean;
  seen: boolean;
  special: boolean;
  index: number;
  onOpen: () => void;
}

const LockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l4 4 10-10" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
    <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
  </svg>
);

export default function DayCard({
  day, unlocked, hasContent, isToday, seen, special, index, onOpen,
}: Props) {
  const canOpen = unlocked && hasContent;
  const delay = { animationDelay: `${index * 25}ms` };

  if (!canOpen) {
    return (
      <div
        style={delay}
        className="animate-card relative flex aspect-[5/6] flex-col items-center justify-center
          rounded-xl border border-white/10 bg-white/[0.04] text-white/30 backdrop-blur-sm"
      >
        <span className="font-display text-xl font-semibold md:text-2xl">{day}</span>
        <span className="mt-1">
          <LockIcon />
        </span>
      </div>
    );
  }

  return (
    <button
      onClick={onOpen}
      style={delay}
      aria-label={`Abrir el día ${day}`}
      className={`animate-card group relative aspect-[5/6] overflow-hidden rounded-xl border
        border-amber-200/40 shadow-lg shadow-black/40 transition duration-300
        hover:-translate-y-0.5 hover:scale-[1.04] focus:outline-none
        focus-visible:ring-2 focus-visible:ring-amber-300
        ${isToday ? "today-glow border-amber-300" : ""}
        ${seen ? "opacity-75 saturate-[.8]" : ""}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.3),transparent_55%)]" />

      {!seen && (
        <>
          <span className="absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-gradient-to-r from-amber-300/70 via-amber-100/90 to-amber-300/70" />
          <span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-gradient-to-b from-amber-300/70 via-amber-100/90 to-amber-300/70" />
        </>
      )}

      <div className="relative z-10 grid h-full place-items-center">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-amber-300/80
          bg-[#1b0b0d] font-display text-sm font-semibold text-amber-200 shadow-md
          transition group-hover:scale-110 md:h-9 md:w-9 md:text-base">
          {day}
        </span>
      </div>

      {special && (
        <span className="absolute right-1 top-1 z-10 text-amber-200 drop-shadow">
          <StarIcon />
        </span>
      )}
      {seen && (
        <span className="absolute left-1 top-1 z-10 grid h-4 w-4 place-items-center rounded-full bg-black/40 text-amber-200">
          <CheckIcon />
        </span>
      )}
    </button>
  );
}