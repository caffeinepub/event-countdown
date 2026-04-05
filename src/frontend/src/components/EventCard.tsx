import { Button } from "@/components/ui/button";
import { Calendar, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CountdownEvent } from "../backend.d.ts";

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
  progressPercent: number;
}

function computeCountdown(targetTimeNano: bigint): CountdownTime {
  const targetMs = Number(targetTimeNano / 1_000_000n);
  const now = Date.now();
  const diff = targetMs - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      isPast: true,
      progressPercent: 100,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  // Progress: approximate start as 30 days before target (or now if less)
  const totalDuration = Math.min(
    30 * 24 * 60 * 60 * 1000,
    targetMs - (now - 30 * 24 * 60 * 60 * 1000),
  );
  const elapsed = totalDuration - diff;
  const progressPercent = Math.max(
    0,
    Math.min(100, (elapsed / totalDuration) * 100),
  );

  return { days, hours, minutes, isPast: false, progressPercent };
}

function formatTargetDate(targetTimeNano: bigint): string {
  const ms = Number(targetTimeNano / 1_000_000n);
  return new Date(ms).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function playChime() {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.18);
    gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + i * 0.18 + 0.05);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      ctx.currentTime + i * 0.18 + 0.5,
    );
    osc.start(ctx.currentTime + i * 0.18);
    osc.stop(ctx.currentTime + i * 0.18 + 0.55);
  });
}

interface EventCardProps {
  event: CountdownEvent;
  index: number;
  onDelete: (id: bigint) => void;
  isDeleting: boolean;
}

export default function EventCard({
  event,
  index,
  onDelete,
  isDeleting,
}: EventCardProps) {
  const [countdown, setCountdown] = useState<CountdownTime>(() =>
    computeCountdown(event.targetTime),
  );
  const [isJustExpired, setIsJustExpired] = useState(false);
  const hasAlerted = useRef<boolean>(false);
  const prevIsPast = useRef<boolean>(computeCountdown(event.targetTime).isPast);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = computeCountdown(event.targetTime);
      setCountdown(next);

      // Detect transition from not-past to past
      if (!prevIsPast.current && next.isPast && !hasAlerted.current) {
        hasAlerted.current = true;
        setIsJustExpired(true);
        playChime();
      }
      prevIsPast.current = next.isPast;
    }, 1000);
    return () => clearInterval(interval);
  }, [event.targetTime]);

  const markerIndex = index + 1;

  return (
    <div
      className={`bg-card rounded-xl border p-5 flex flex-col gap-3 transition-all duration-200 hover:shadow-card-hover${
        isJustExpired ? " card-pulse-glow" : ""
      }`}
      style={{
        borderColor: isJustExpired
          ? "oklch(0.598 0.183 240)"
          : "oklch(0.918 0.015 237)",
        boxShadow: isJustExpired
          ? undefined
          : "0 8px 20px rgba(17, 24, 39, 0.10)",
      }}
      data-ocid={`events.item.${markerIndex}`}
    >
      {/* Header: icon badge + event name */}
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg"
          style={{ backgroundColor: "oklch(0.598 0.183 240)" }}
        >
          <Calendar className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="text-sm font-semibold leading-tight truncate"
            style={{ color: "oklch(0.178 0.012 254)" }}
          >
            {event.name}
          </h3>
          <p
            className="text-xs mt-0.5"
            style={{ color: "oklch(0.52 0.008 262)" }}
          >
            {formatTargetDate(event.targetTime)}
          </p>
        </div>
      </div>

      {/* Countdown display */}
      {countdown.isPast ? (
        isJustExpired ? (
          <span
            className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: "oklch(0.598 0.183 240)" }}
          >
            🎉 Time&apos;s up!
          </span>
        ) : (
          <p
            className="text-sm font-medium"
            style={{ color: "oklch(0.52 0.008 262)" }}
          >
            Event has passed
          </p>
        )
      ) : (
        <div className="flex items-baseline gap-1 flex-wrap">
          <span
            className="text-lg font-bold"
            style={{ color: "oklch(0.598 0.183 240)" }}
          >
            {countdown.days}d
          </span>
          <span
            className="text-base font-semibold"
            style={{ color: "oklch(0.178 0.012 254)" }}
          >
            {" "}
            {countdown.hours}h
          </span>
          <span
            className="text-base font-semibold"
            style={{ color: "oklch(0.178 0.012 254)" }}
          >
            {" "}
            {countdown.minutes}m
          </span>
          <span
            className="text-xs ml-1"
            style={{ color: "oklch(0.52 0.008 262)" }}
          >
            remaining
          </span>
        </div>
      )}

      {/* Progress bar */}
      <div
        className="w-full h-1.5 rounded-full overflow-hidden"
        style={{ backgroundColor: "oklch(0.918 0.015 237)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${countdown.progressPercent}%`,
            backgroundColor: "oklch(0.598 0.183 240)",
          }}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end pt-1">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDelete(event.id)}
          disabled={isDeleting}
          className="flex items-center gap-1.5 text-xs h-7 px-3 rounded-lg transition-colors"
          style={{
            borderColor: "oklch(0.918 0.015 237)",
            color: "oklch(0.52 0.008 262)",
          }}
          data-ocid={`events.delete_button.${markerIndex}`}
        >
          <Trash2 className="w-3 h-3" />
          Delete
        </Button>
      </div>
    </div>
  );
}
