"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const modes = ["light", "dark"] as const;
type Mode = (typeof modes)[number];

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("theme");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const nextMode = () => {
    const current = modes.indexOf(mode);
    setMode(modes[(current + 1) % modes.length]);
  };

  const Icon = mode === "light" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={nextMode}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface/80 text-muted transition hover:border-brand-500 hover:text-ink dark:hover:text-cloud"
      aria-label={mode === "light" ? "Light theme" : "Dark theme"}
      title={mode === "light" ? "Light theme" : "Dark theme"}
    >
      <Icon className="h-4 w-4" aria-hidden />
    </button>
  );
}
