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
  const r = size / 2 - 6;
  const rimR = size / 2 - 2;

  const secondDeg = time.seconds * 6;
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

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = i * 6;
    const isHour = i % 5 === 0;
    const outerR = r - 4;
    const innerR = isHour ? outerR - 14 : outerR - 7;
    const outer = polarToXY(angle, outerR);
    const inner = polarToXY(angle, innerR);
    return { outer, inner, isHour };
  });

  const numerals = Array.from({ length: 12 }, (_, i) => {
    const num = i + 1;
    const angle = num * 30;
    const pos = polarToXY(angle, r - 30);
    return { num, pos };
  });

  const fontSize = size * 0.077;

  // Blues
  const faceColor = "#0d1b3e";
  const rimColor = "#1a3a8f";
  const tickColor = "#4d8af0";
  const numeralColor = "#7eb3ff";
  const handColor = "#a8d4ff";
  const secondColor = "#60a5fa";
  const hubColor = "#2563eb";

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label="Analog clock showing current local time"
      role="img"
    >
      <defs>
        <radialGradient id="rimGradient" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="50%" stopColor={rimColor} />
          <stop offset="100%" stopColor="#0f2060" />
        </radialGradient>
        <radialGradient id="faceGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#112060" />
          <stop offset="100%" stopColor={faceColor} />
        </radialGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="8"
            floodColor="#2563eb"
            floodOpacity="0.6"
          />
        </filter>
      </defs>

      {/* Rim */}
      <circle
        cx={cx}
        cy={cy}
        r={rimR}
        fill="url(#rimGradient)"
        filter="url(#glow)"
      />

      {/* Face */}
      <circle cx={cx} cy={cy} r={r} fill="url(#faceGradient)" />

      {/* Ticks */}
      {ticks.map((tick, i) => (
        <line
          // biome-ignore lint/suspicious/noArrayIndexKey: stable index
          key={i}
          x1={tick.outer.x}
          y1={tick.outer.y}
          x2={tick.inner.x}
          y2={tick.inner.y}
          stroke={tickColor}
          strokeWidth={tick.isHour ? 2.2 : 1.1}
          strokeLinecap="round"
        />
      ))}

      {/* Numerals */}
      {numerals.map(({ num, pos }) => (
        <text
          key={num}
          x={pos.x}
          y={pos.y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight="700"
          fill={numeralColor}
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        >
          {num}
        </text>
      ))}

      {/* Hour hand */}
      <path
        d={handPath(hourDeg, r * 0.48, r * 0.08, r * 0.05)}
        fill={handColor}
      />

      {/* Minute hand */}
      <path
        d={handPath(minuteDeg, r * 0.68, r * 0.1, r * 0.038)}
        fill={handColor}
      />

      {/* Second hand */}
      <line
        x1={polarToXY(secondDeg + 180, r * 0.18).x}
        y1={polarToXY(secondDeg + 180, r * 0.18).y}
        x2={polarToXY(secondDeg, r * 0.75).x}
        y2={polarToXY(secondDeg, r * 0.75).y}
        stroke={secondColor}
        strokeWidth={size * 0.008}
        strokeLinecap="round"
      />
      <circle
        cx={polarToXY(secondDeg + 180, r * 0.14).x}
        cy={polarToXY(secondDeg + 180, r * 0.14).y}
        r={size * 0.016}
        fill={secondColor}
      />

      {/* Center hub */}
      <circle cx={cx} cy={cy} r={size * 0.028} fill={hubColor} />
      <circle cx={cx} cy={cy} r={size * 0.012} fill={secondColor} />
    </svg>
  );
}
