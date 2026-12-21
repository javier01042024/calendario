const BOKEH = ["#fbbf24", "#ef4444", "#22c55e", "#f59e0b", "#fb7185"];

interface Bokeh { left: number; top: number; size: number; color: string; dur: number; delay: number }
interface Spark { left: number; top: number; dur: number; delay: number }

const randomValue = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

const bokeh: Bokeh[] = Array.from({ length: 12 }, (_, i) => ({
  left: randomValue(i * 6 + 1) * 100,
  top: randomValue(i * 6 + 2) * 100,
  size: 50 + randomValue(i * 6 + 3) * 120,
  color: BOKEH[Math.floor(randomValue(i * 6 + 4) * BOKEH.length)],
  dur: 14 + randomValue(i * 6 + 5) * 14,
  delay: -randomValue(i * 6 + 6) * 20,
}));

const sparks: Spark[] = Array.from({ length: 22 }, (_, i) => ({
  left: randomValue(i * 4 + 100) * 100,
  top: randomValue(i * 4 + 101) * 100,
  dur: 2.5 + randomValue(i * 4 + 102) * 4,
  delay: -randomValue(i * 4 + 103) * 6,
}));

export default function Ambient() {

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {bokeh.map((b, i) => (
        <span
          key={`b${i}`}
          className="bokeh"
          style={{
            left: `${b.left}%`,
            top: `${b.top}%`,
            width: b.size,
            height: b.size,
            background: b.color,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
      {sparks.map((s, i) => (
        <span
          key={`s${i}`}
          className="spark"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}