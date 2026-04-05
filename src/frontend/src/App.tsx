import { Button } from "@/components/ui/button";
import {
  Clock,
  Github,
  Instagram,
  Palette,
  Twitter,
  Wifi,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import AnalogClock from "./components/AnalogClock";

const currentYear = new Date().getFullYear();

const features = [
  {
    icon: Zap,
    title: "Real-Time Accuracy",
    description:
      "Synced to your device's clock with millisecond precision — every tick is exactly on time, every time.",
  },
  {
    icon: Palette,
    title: "Elegant Design",
    description:
      "A timeless analog face crafted with care — bold numerals, tapered hands, and a refined metallic rim.",
  },
  {
    icon: Wifi,
    title: "Always On",
    description:
      "Runs entirely in your browser with no server needed. Works offline, loads instantly, and never sleeps.",
  },
];

const footerLinks = {
  Product: ["Features", "Changelog", "Roadmap", "Pricing"],
  Resources: ["Documentation", "API Reference", "Support", "Status"],
  Company: ["About", "Blog", "Careers", "Contact"],
};

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
];

export default function App() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.963 0.004 168)" }}
    >
      {/* ─── Header ─────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 w-full border-b border-border/40 backdrop-blur-sm"
        style={{ backgroundColor: "oklch(0.93 0.012 175 / 0.95)" }}
        data-ocid="header.section"
      >
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5" data-ocid="header.link">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "oklch(0.245 0.005 168)" }}
            >
              <Clock
                className="w-3.5 h-3.5"
                style={{ color: "oklch(0.98 0 0)" }}
              />
            </div>
            <span
              className="text-lg font-semibold tracking-tight"
              style={{
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                color: "oklch(0.18 0.006 167)",
              }}
            >
              ChronoFlow
            </span>
          </div>

          {/* Nav links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {["Features", "Support", "Blog", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: "oklch(0.54 0.015 165)" }}
                data-ocid={`nav.${item.toLowerCase()}.link`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <Button
            className="rounded-full px-5 text-sm font-medium"
            style={{
              backgroundColor: "oklch(0.673 0.064 193)",
              color: "oklch(0.98 0 0)",
            }}
            data-ocid="header.get_started.button"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* ─── Hero ────────────────────────────────────────────────────── */}
      <main id="features">
        <section className="container mx-auto px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <div
                className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full text-xs font-medium border"
                style={{
                  backgroundColor: "oklch(0.91 0.018 190 / 0.5)",
                  borderColor: "oklch(0.673 0.064 193 / 0.35)",
                  color: "oklch(0.42 0.05 193)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                Now live — Version 1.0
              </div>

              <h1
                className="text-4xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tight"
                style={{ color: "oklch(0.18 0.006 167)" }}
              >
                Timeless Elegance,{" "}
                <span
                  style={{
                    fontStyle: "italic",
                    fontFamily: "'DM Serif Display', serif",
                    color: "oklch(0.42 0.05 193)",
                  }}
                >
                  Modern Flow.
                </span>
              </h1>

              <p
                className="text-base lg:text-lg leading-relaxed max-w-md"
                style={{ color: "oklch(0.54 0.015 165)" }}
              >
                A beautifully crafted analog clock that lives in your browser.
                No apps, no installs — just pure, precise timekeeping wrapped in
                elegant design.
              </p>

              <div className="flex items-center gap-4 flex-wrap">
                <Button
                  className="rounded-full px-7 py-3 text-sm font-semibold h-auto"
                  style={{
                    backgroundColor: "oklch(0.245 0.005 168)",
                    color: "oklch(0.98 0 0)",
                  }}
                  data-ocid="hero.primary_button"
                >
                  View the Clock
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full px-7 py-3 text-sm font-semibold h-auto border"
                  style={{
                    borderColor: "oklch(0.245 0.005 168 / 0.4)",
                    color: "oklch(0.245 0.005 168)",
                    backgroundColor: "transparent",
                  }}
                  data-ocid="hero.secondary_button"
                >
                  Learn More
                </Button>
              </div>
            </motion.div>

            {/* Right column — clock mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="flex justify-center lg:justify-end"
            >
              <div className="animate-float">
                {/* App window mockup card */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    boxShadow:
                      "0 24px 64px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)",
                    backgroundColor: "oklch(0.98 0 0)",
                    width: 380,
                    maxWidth: "90vw",
                  }}
                >
                  {/* Window chrome */}
                  <div
                    className="flex items-center gap-2 px-4 py-3 border-b"
                    style={{
                      backgroundColor: "oklch(0.955 0.005 168)",
                      borderColor: "oklch(0.89 0.008 168)",
                    }}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: "#FF5F57" }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: "#FEBC2E" }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: "#28C840" }}
                    />
                    <span
                      className="ml-4 text-xs"
                      style={{ color: "oklch(0.54 0.015 165)" }}
                    >
                      chronoflow.app
                    </span>
                  </div>

                  {/* Clock area */}
                  <div
                    className="flex items-center justify-center py-10 px-8"
                    style={{ backgroundColor: "oklch(0.972 0.004 168)" }}
                  >
                    <AnalogClock size={260} />
                  </div>

                  {/* Mockup footer */}
                  <div
                    className="px-6 py-4 text-center border-t"
                    style={{
                      backgroundColor: "oklch(0.98 0 0)",
                      borderColor: "oklch(0.89 0.008 168)",
                    }}
                  >
                    <p
                      className="text-xs font-medium"
                      style={{ color: "oklch(0.54 0.015 165)" }}
                    >
                      ⏱ Local time — updating every second
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── Features ─────────────────────────────────────────────── */}
        <section
          id="features-detail"
          className="py-20 lg:py-28"
          style={{ backgroundColor: "oklch(0.955 0.006 170)" }}
        >
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <h2
                className="text-3xl lg:text-4xl mb-4"
                style={{ color: "oklch(0.18 0.006 167)" }}
              >
                Why ChronoFlow?
              </h2>
              <p
                className="text-base max-w-xl mx-auto leading-relaxed"
                style={{ color: "oklch(0.54 0.015 165)" }}
              >
                Designed for those who appreciate the beauty of time displayed
                with precision and grace.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  data-ocid={`features.item.${idx + 1}`}
                >
                  <div
                    className="rounded-2xl p-7 h-full flex flex-col gap-4 border"
                    style={{
                      backgroundColor: "oklch(0.98 0 0)",
                      borderColor: "oklch(0.89 0.008 168)",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                    }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: "oklch(0.91 0.018 190 / 0.6)" }}
                    >
                      <feature.icon
                        className="w-5 h-5"
                        style={{ color: "oklch(0.42 0.05 193)" }}
                      />
                    </div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: "oklch(0.18 0.006 167)" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "oklch(0.54 0.015 165)" }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA Banner ───────────────────────────────────────────── */}
        <section className="py-20 lg:py-24 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden relative flex flex-col items-center text-center py-16 px-8 gap-6"
            style={{
              backgroundColor: "oklch(0.245 0.005 168)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
            }}
          >
            {/* decorative circles */}
            <div
              className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10"
              style={{ backgroundColor: "oklch(0.673 0.064 193)" }}
            />
            <div
              className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full opacity-10"
              style={{ backgroundColor: "oklch(0.673 0.064 193)" }}
            />

            <h2
              className="text-3xl lg:text-4xl relative z-10"
              style={{ color: "oklch(0.98 0 0)" }}
            >
              Time waits for no one.
            </h2>
            <p
              className="text-base max-w-md relative z-10 leading-relaxed"
              style={{ color: "oklch(0.75 0.012 165)" }}
            >
              Add ChronoFlow to your browser home screen and let timekeeping
              become a visual experience.
            </p>
            <Button
              className="rounded-full px-8 py-3 h-auto text-sm font-semibold relative z-10"
              style={{
                backgroundColor: "oklch(0.673 0.064 193)",
                color: "oklch(0.98 0 0)",
              }}
              data-ocid="cta.primary_button"
            >
              Get Started — It's Free
            </Button>
          </motion.div>
        </section>
      </main>

      {/* ─── Footer ──────────────────────────────────────────────────── */}
      <footer
        className="mt-auto py-16 px-6"
        style={{ backgroundColor: "oklch(0.2 0.008 168)" }}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.673 0.064 193)" }}
                >
                  <Clock
                    className="w-3.5 h-3.5"
                    style={{ color: "oklch(0.98 0 0)" }}
                  />
                </div>
                <span
                  className="text-base font-semibold"
                  style={{ color: "oklch(0.9 0.006 165)" }}
                >
                  ChronoFlow
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "oklch(0.6 0.008 165)" }}
              >
                A timeless analog clock for the modern web. Precise, beautiful,
                and always on.
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-opacity hover:opacity-70"
                    style={{ backgroundColor: "oklch(0.32 0.008 168)" }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: "oklch(0.7 0.008 165)" }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h4
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "oklch(0.55 0.01 170)" }}
                >
                  {section}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        className="text-sm transition-opacity hover:opacity-70 text-left"
                        style={{ color: "oklch(0.65 0.008 165)" }}
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{
              borderColor: "oklch(0.32 0.008 168)",
              color: "oklch(0.5 0.008 165)",
            }}
          >
            <p>
              &copy; {currentYear}. Built with ♥ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-70 transition-opacity"
              >
                caffeine.ai
              </a>
            </p>
            <p>Privacy Policy · Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
