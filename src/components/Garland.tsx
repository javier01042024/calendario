const COLORS = ["#ef4444", "#fbbf24", "#22c55e", "#60a5fa", "#f97316", "#f472b6"];
const SWAG_W = 200;
const SAG = 60;
const COUNT = 12;

function build() {
  let path = "M0,4";
  const bulbs: { x: number; y: number; color: string; delay: number }[] = [];
  let i = 0;

  for (let s = 0; s < COUNT; s++) {
    const x0 = s * SWAG_W;
    const x1 = x0 + SWAG_W / 2;
    const x2 = x0 + SWAG_W;
    path += ` Q${x1},${2 * SAG + 4} ${x2},4`;

    for (const t of [0.14, 0.32, 0.5, 0.68, 0.86]) {
      const u = 1 - t;
      bulbs.push({
        x: u * u * x0 + 2 * u * t * x1 + t * t * x2,
        y: 4 * u * t * SAG + 4,
        color: COLORS[i % COLORS.length],
        delay: (i % 7) * 0.35,
      });
      i++;
    }
  }
  return { path, bulbs };
}

export default function Garland() {
  const { path, bulbs } = build();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 overflow-hidden"
    >
      <svg
        width={2400}
        height={112}
        viewBox="0 0 2400 112"
        className="absolute left-1/2 top-0 max-w-none"
        style={{ transform: "translateX(-50%) scale(0.55)", transformOrigin: "top center" }}
      >
        <path d={path} fill="none" stroke="rgba(232,194,106,0.35)" strokeWidth="2" />
        {bulbs.map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <circle
              cy={15}
              r={13}
              fill={b.color}
              opacity={0.35}
              className="bulb-glow"
              style={{ animationDelay: `${b.delay}s` }}
            />
            <rect x={-2.5} y={0} width={5} height={6} rx={1} fill="#6b5521" />
            <ellipse
              cy={14}
              rx={5}
              ry={8}
              fill={b.color}
              className="bulb"
              style={{ animationDelay: `${b.delay}s` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}