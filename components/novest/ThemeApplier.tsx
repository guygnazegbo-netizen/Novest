"use client";

import { useEffect } from "react";
import { useNovestStore } from "@/lib/store";

export function ThemeApplier() {
  const theme = useNovestStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return null;
}
