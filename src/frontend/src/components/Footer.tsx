export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="w-full mt-auto"
      style={{ backgroundColor: "oklch(0.198 0.048 243)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-5">
          <span
            className="text-xs cursor-default"
            style={{ color: "oklch(0.65 0.010 237)" }}
          >
            Privacy Policy
          </span>
          <span
            className="text-xs cursor-default"
            style={{ color: "oklch(0.65 0.010 237)" }}
          >
            Terms
          </span>
          <span
            className="text-xs cursor-default"
            style={{ color: "oklch(0.65 0.010 237)" }}
          >
            Contact
          </span>
        </div>
        <p className="text-xs" style={{ color: "oklch(0.55 0.008 237)" }}>
          &copy; {year}. Built with &#10084;&#65039; using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors"
            style={{ color: "oklch(0.65 0.010 237)" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
