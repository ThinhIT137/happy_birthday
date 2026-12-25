export function PartyGarland() {
  const flags = [
    { x1: 68, y1: 18, x2: 102, y2: 27, tipX: 81, tipY: 61, fill: "#ebb4b9" },
    { x1: 118, y1: 31, x2: 152, y2: 39, tipX: 131, tipY: 74, fill: "#f4ead4" },
    { x1: 170, y1: 42, x2: 204, y2: 47, tipX: 184, tipY: 82, fill: "#9fb59f" },
    { x1: 222, y1: 49, x2: 256, y2: 52, tipX: 238, tipY: 87, fill: "#9fb3c4" },
    { x1: 304, y1: 52, x2: 338, y2: 49, tipX: 322, tipY: 87, fill: "#ebb4b9" },
    { x1: 356, y1: 47, x2: 390, y2: 42, tipX: 376, tipY: 82, fill: "#f4ead4" },
    { x1: 408, y1: 39, x2: 442, y2: 31, tipX: 429, tipY: 74, fill: "#9fb59f" },
    { x1: 458, y1: 27, x2: 492, y2: 18, tipX: 479, tipY: 61, fill: "#9fb3c4" },
  ] as const;

  const beads = [
    { cx: 161, cy: 40 },
    { cx: 280, cy: 52 },
    { cx: 399, cy: 40 },
  ] as const;

  return (
    <svg
      viewBox="0 0 560 108"
      className="pointer-events-none h-auto w-[min(92vw,560px)] select-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
      aria-hidden="true"
    >
      <path
        d="M 18 4 Q 280 76 542 4"
        fill="none"
        stroke="#d4af68"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {flags.map((flag, idx) => (
        <polygon
          key={idx}
          points={`${flag.x1},${flag.y1} ${flag.x2},${flag.y2} ${flag.tipX},${flag.tipY}`}
          fill={flag.fill}
          opacity="0.95"
        />
      ))}
      {beads.map((bead, idx) => (
        <circle
          key={idx}
          cx={bead.cx}
          cy={bead.cy}
          r="5"
          fill="#d9b56c"
          stroke="#7b5823"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}
