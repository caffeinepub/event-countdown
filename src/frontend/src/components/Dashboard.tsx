import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarX, Plus } from "lucide-react";
import type { CountdownEvent } from "../backend.d.ts";
import EventCard from "./EventCard";

interface DashboardProps {
  events: CountdownEvent[];
  isLoading: boolean;
  onAddEvent: () => void;
  onDelete: (id: bigint) => void;
  isDeletingId: bigint | null;
}

export default function Dashboard({
  events,
  isLoading,
  onAddEvent,
  onDelete,
  isDeletingId,
}: DashboardProps) {
  return (
    <main className="flex-1 w-full">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Section header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2
              className="text-2xl font-bold"
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                color: "oklch(0.178 0.012 254)",
              }}
            >
              My Countdowns
            </h2>
            <p
              className="text-sm mt-1"
              style={{ color: "oklch(0.52 0.008 262)" }}
            >
              {isLoading
                ? "Loading your events..."
                : events.length === 0
                  ? "No events yet. Add your first countdown!"
                  : `${events.length} event${events.length !== 1 ? "s" : ""} tracked`}
            </p>
          </div>
          <Button
            onClick={onAddEvent}
            className="hidden md:flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold shadow-sm"
            style={{
              backgroundColor: "oklch(0.598 0.183 240)",
              color: "white",
              border: "none",
            }}
            data-ocid="dashboard.open_modal_button"
          >
            <Plus className="w-4 h-4" />
            Add New Event
          </Button>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="dashboard.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card rounded-xl border p-5 flex flex-col gap-3"
                style={{
                  borderColor: "oklch(0.918 0.015 237)",
                  boxShadow: "0 8px 20px rgba(17,24,39,0.10)",
                }}
              >
                <div className="flex items-start gap-3">
                  <Skeleton className="w-9 h-9 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-3/4 mb-1.5" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-1.5 w-full rounded-full" />
                <div className="flex justify-end">
                  <Skeleton className="h-7 w-16 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && events.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="dashboard.empty_state"
          >
            <div
              className="flex items-center justify-center w-16 h-16 rounded-2xl mb-5"
              style={{ backgroundColor: "oklch(0.956 0.013 237)" }}
            >
              <CalendarX
                className="w-8 h-8"
                style={{ color: "oklch(0.598 0.183 240)" }}
              />
            </div>
            <h3
              className="text-lg font-semibold mb-2"
              style={{
                fontFamily: "Bricolage Grotesque, sans-serif",
                color: "oklch(0.178 0.012 254)",
              }}
            >
              No countdowns yet
            </h3>
            <p
              className="text-sm max-w-xs mb-6"
              style={{ color: "oklch(0.52 0.008 262)" }}
            >
              Create your first event countdown — birthdays, trips, deadlines,
              launches, and more.
            </p>
            <Button
              onClick={onAddEvent}
              className="flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: "oklch(0.598 0.183 240)",
                color: "white",
                border: "none",
              }}
              data-ocid="dashboard.primary_button"
            >
              <Plus className="w-4 h-4" />
              Add Your First Event
            </Button>
          </div>
        )}

        {/* Events grid */}
        {!isLoading && events.length > 0 && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="events.list"
          >
            {events.map((event, index) => (
              <div
                key={String(event.id)}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <EventCard
                  event={event}
                  index={index}
                  onDelete={onDelete}
                  isDeleting={isDeletingId === event.id}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Add button (mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden">
        <Button
          onClick={onAddEvent}
          className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-lg"
          style={{
            backgroundColor: "oklch(0.598 0.183 240)",
            color: "white",
            border: "none",
          }}
          data-ocid="dashboard.secondary_button"
        >
          <Plus className="w-5 h-5" />
          Add Event
        </Button>
      </div>
    </main>
  );
}
