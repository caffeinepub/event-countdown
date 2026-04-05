import { Button } from "@/components/ui/button";
import { Plus, Timer } from "lucide-react";

interface NavbarProps {
  onAddEvent: () => void;
}

export default function Navbar({ onAddEvent }: NavbarProps) {
  return (
    <header
      className="w-full"
      style={{ backgroundColor: "oklch(0.198 0.048 243)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2" data-ocid="navbar.section">
          <div
            className="flex items-center justify-center w-8 h-8 rounded-lg"
            style={{ backgroundColor: "oklch(0.598 0.183 240)" }}
          >
            <Timer className="w-4 h-4 text-white" />
          </div>
          <span
            className="text-xl font-bold tracking-tight"
            style={{
              color: "oklch(0.97 0.006 237)",
              fontFamily: "Bricolage Grotesque, sans-serif",
            }}
          >
            EventSync
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6">
          <span
            className="text-sm font-medium cursor-default"
            style={{ color: "oklch(0.85 0.010 237)" }}
            data-ocid="navbar.link"
          >
            Dashboard
          </span>
          <span
            className="text-sm font-medium cursor-default"
            style={{ color: "oklch(0.85 0.010 237)" }}
            data-ocid="navbar.link"
          >
            My Events
          </span>
        </nav>

        {/* Add Event button */}
        <Button
          onClick={onAddEvent}
          className="flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold shadow-sm transition-all"
          style={{
            backgroundColor: "oklch(0.598 0.183 240)",
            color: "white",
            border: "none",
          }}
          data-ocid="navbar.open_modal_button"
        >
          <Plus className="w-4 h-4" />
          Add Event
        </Button>
      </div>
    </header>
  );
}
