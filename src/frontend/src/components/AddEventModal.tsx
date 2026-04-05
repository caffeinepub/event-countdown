import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useState } from "react";

interface AddEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (name: string, targetTime: bigint) => Promise<void>;
  isAdding: boolean;
}

export default function AddEventModal({
  open,
  onOpenChange,
  onAdd,
  isAdding,
}: AddEventModalProps) {
  const [name, setName] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [nameError, setNameError] = useState("");
  const [dateError, setDateError] = useState("");

  function resetForm() {
    setName("");
    setDateTime("");
    setNameError("");
    setDateError("");
  }

  function handleOpenChange(value: boolean) {
    if (!value) resetForm();
    onOpenChange(value);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let hasError = false;

    if (!name.trim()) {
      setNameError("Event name is required.");
      hasError = true;
    } else {
      setNameError("");
    }

    if (!dateTime) {
      setDateError("Please select a date and time.");
      hasError = true;
    } else {
      const selectedDate = new Date(dateTime);
      if (selectedDate <= new Date()) {
        setDateError("Date must be in the future.");
        hasError = true;
      } else {
        setDateError("");
      }
    }

    if (hasError) return;

    const targetMs = new Date(dateTime).getTime();
    const targetNano = BigInt(targetMs) * 1_000_000n;

    await onAdd(name.trim(), targetNano);
    resetForm();
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-md rounded-2xl"
        data-ocid="add_event.dialog"
      >
        <DialogHeader>
          <DialogTitle
            className="text-xl font-bold"
            style={{
              fontFamily: "Bricolage Grotesque, sans-serif",
              color: "oklch(0.178 0.012 254)",
            }}
          >
            Add New Event
          </DialogTitle>
          <DialogDescription style={{ color: "oklch(0.52 0.008 262)" }}>
            Enter your event details. The countdown will start immediately.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-2">
          {/* Event name */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="event-name"
              className="text-sm font-medium"
              style={{ color: "oklch(0.178 0.012 254)" }}
            >
              Event Name
            </Label>
            <Input
              id="event-name"
              type="text"
              placeholder="e.g. My Birthday, Product Launch"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg h-10"
              style={{
                borderColor: nameError
                  ? "oklch(0.577 0.245 27.325)"
                  : "oklch(0.918 0.015 237)",
              }}
              autoComplete="off"
              data-ocid="add_event.input"
            />
            {nameError && (
              <p
                className="text-xs"
                style={{ color: "oklch(0.577 0.245 27.325)" }}
                data-ocid="add_event.name_error"
              >
                {nameError}
              </p>
            )}
          </div>

          {/* Date & time */}
          <div className="flex flex-col gap-1.5">
            <Label
              htmlFor="event-datetime"
              className="text-sm font-medium"
              style={{ color: "oklch(0.178 0.012 254)" }}
            >
              Date &amp; Time
            </Label>
            <Input
              id="event-datetime"
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="rounded-lg h-10"
              style={{
                borderColor: dateError
                  ? "oklch(0.577 0.245 27.325)"
                  : "oklch(0.918 0.015 237)",
              }}
              data-ocid="add_event.select"
            />
            {dateError && (
              <p
                className="text-xs"
                style={{ color: "oklch(0.577 0.245 27.325)" }}
                data-ocid="add_event.date_error"
              >
                {dateError}
              </p>
            )}
          </div>

          <DialogFooter className="flex gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              className="flex-1 rounded-lg"
              disabled={isAdding}
              data-ocid="add_event.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 rounded-lg font-semibold"
              disabled={isAdding}
              style={{
                backgroundColor: "oklch(0.598 0.183 240)",
                color: "white",
              }}
              data-ocid="add_event.submit_button"
            >
              {isAdding ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Event"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
