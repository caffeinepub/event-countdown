import { useEffect, useState } from "react";

interface ClockTime {
  hours: number;
  minutes: number;
  seconds: number;
}

function getTime(): ClockTime {
  const now = new Date();
  return {
    hours: now.getHours() % 12,
    minutes: now.getMinutes(),
    seconds: now.getSeconds(),
  };
}

export default function AnalogClock({ size = 300 }: { size?: number }) {
  const [time, setTime] = useState<ClockTime>(getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6; // inner radius for face
  const rimR = size / 2 - 2; // rim radius

  // Angles
  const secondDeg = time.seconds * 6; // 6 deg per second
  const minuteDeg = time.minutes * 6 + time.seconds * 0.1;
  const hourDeg = time.hours * 30 + time.minutes * 0.5;

  function polarToXY(angle: number, radius: number) {
    const rad = ((angle - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  }

  function handPath(
    angle: number,
    length: number,
    tailLength: number,
    width: number,
  ) {
    const tip = polarToXY(angle, length);
    const tail = polarToXY(angle + 180, tailLength);
    const perp1 = polarToXY(angle + 90, width / 2);
    const perp2 = polarToXY(angle - 90, width / 2);
    return `M ${tail.x},${tail.y} L ${perp1.x},${perp1.y} L ${tip.x},${tip.y} L ${perp2.x},${perp2.y} Z`;
  }

  // Tick marks
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = i * 6;
    const isHour = i % 5 === 0;
    const outerR = r - 4;
    const innerR = isHour ? outerR - 14 : outerR - 7;
    const outer = polarToXY(angle, outerR);
    const inner = polarToXY(angle, innerR);
    return { outer, inner, isHour };
  });

  // Numerals
  const numerals = Array.from({ length: 12 }, (_, i) => {
    const num = i + 1;
    const angle = num * 30;
    const pos = polarToXY(angle, r - 30);
    return { num, pos };
  });

  const fontSize = size * 0.077;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label="Analog clock showing current local time"
      role="img"
    >
      {/* Outer metallic rim gradient */}
      <defs>
        <radialGradient id="rimGradient" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#a8adb0" />
          <stop offset="50%" stopColor="#6b6e70" />
          <stop offset="100%" stopColor="#4a4d4f" />
        </radialGradient>
        <radialGradient id="faceGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6f6f4" />
          <stop offset="75%" stopColor="#f2f2f0" />
          <stop offset="100%" stopColor="#e8e8e5" />
        </radialGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="6"
            floodColor="rgba(0,0,0,0.25)"
          />
        </filter>
      </defs>

      {/* Metallic rim */}
      <circle
        cx={cx}
        cy={cy}
        r={rimR}
        fill="url(#rimGradient)"
        filter="url(#softShadow)"
      />

      {/* Clock face */}
      <circle cx={cx} cy={cy} r={r} fill="url(#faceGradient)" />

      {/* Tick marks */}
      {ticks.map((tick, i) => (
        <line
          // biome-ignore lint/suspicious/noArrayIndexKey: stable index
          key={i}
          x1={tick.outer.x}
          y1={tick.outer.y}
          x2={tick.inner.x}
          y2={tick.inner.y}
          stroke="#1B1E1D"
          strokeWidth={tick.isHour ? 2.2 : 1.1}
          strokeLinecap="round"
        />
      ))}

      {/* Arabic numerals */}
      {numerals.map(({ num, pos }) => (
        <text
          key={num}
          x={pos.x}
          y={pos.y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight="700"
          fill="#1B1E1D"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        >
          {num}
        </text>
      ))}

      {/* Hour hand */}
      <path
        d={handPath(hourDeg, r * 0.48, r * 0.08, r * 0.05)}
        fill="#1B1E1D"
        style={{ transition: "d 0.3s ease" }}
      />

      {/* Minute hand */}
      <path
        d={handPath(minuteDeg, r * 0.68, r * 0.1, r * 0.038)}
        fill="#1B1E1D"
        style={{ transition: "d 0.3s ease" }}
      />

      {/* Second hand */}
      <line
        x1={polarToXY(secondDeg + 180, r * 0.18).x}
        y1={polarToXY(secondDeg + 180, r * 0.18).y}
        x2={polarToXY(secondDeg, r * 0.75).x}
        y2={polarToXY(secondDeg, r * 0.75).y}
        stroke="#D34A44"
        strokeWidth={size * 0.008}
        strokeLinecap="round"
      />
      {/* Second hand counterbalance */}
      <circle
        cx={polarToXY(secondDeg + 180, r * 0.14).x}
        cy={polarToXY(secondDeg + 180, r * 0.14).y}
        r={size * 0.016}
        fill="#D34A44"
      />

      {/* Center hub */}
      <circle cx={cx} cy={cy} r={size * 0.028} fill="#1B1E1D" />
      <circle cx={cx} cy={cy} r={size * 0.012} fill="#D34A44" />
    </svg>
  );
}
