import React, { createContext, useContext, useState, useEffect } from "react";

export const THEMES = {
  aurora: {
    id: "aurora",
    label: "Cyber Aurora",
    swatch: "from-cyan-400 via-indigo-500 to-fuchsia-500",
    dot: "bg-cyan-400",
    bgPrimary: "bg-[#050711]",
    bgSecondary: "bg-[#090d1e]",
    surface: "bg-[#0e1428]/75",
    surfaceBorder: "border-indigo-500/20",
    accentText: "text-cyan-400",
    accentTextAlt: "text-fuchsia-400",
    gradientText: "from-cyan-300 via-indigo-400 to-fuchsia-400",
    gradientBtn: "from-cyan-500 via-indigo-500 to-fuchsia-500 hover:from-cyan-400 hover:via-indigo-400 hover:to-fuchsia-400",
    gradientBadge: "from-cyan-500 to-indigo-600",
    glowShadow: "shadow-indigo-500/25 hover:shadow-cyan-400/35",
    orbA: "bg-indigo-600/20",
    orbB: "bg-fuchsia-600/15",
    orbC: "bg-cyan-500/10",
    ringAccent: "hover:border-cyan-400/50",
    pillBg: "bg-cyan-500/10 border-cyan-400/25 text-cyan-300",
    timelineLine: "from-cyan-400 via-indigo-500 to-fuchsia-500",
    glareColor: "rgba(34, 211, 238, 0.16)",
    canvasPrimary: "34, 211, 238",
    canvasSecondary: "168, 85, 247",
    canvasTertiary: "99, 102, 241",
  },
  emerald: {
    id: "emerald",
    label: "Emerald Matrix",
    swatch: "from-emerald-400 via-teal-400 to-cyan-400",
    dot: "bg-emerald-400",
    bgPrimary: "bg-[#040a09]",
    bgSecondary: "bg-[#081311]",
    surface: "bg-[#0c1d19]/75",
    surfaceBorder: "border-emerald-500/20",
    accentText: "text-emerald-400",
    accentTextAlt: "text-teal-300",
    gradientText: "from-emerald-300 via-teal-400 to-cyan-400",
    gradientBtn: "from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400",
    gradientBadge: "from-emerald-500 to-teal-600",
    glowShadow: "shadow-emerald-500/25 hover:shadow-teal-400/35",
    orbA: "bg-emerald-600/20",
    orbB: "bg-teal-600/15",
    orbC: "bg-cyan-500/10",
    ringAccent: "hover:border-emerald-400/50",
    pillBg: "bg-emerald-500/10 border-emerald-400/25 text-emerald-300",
    timelineLine: "from-emerald-400 via-teal-400 to-cyan-400",
    glareColor: "rgba(16, 185, 129, 0.16)",
    canvasPrimary: "16, 185, 129",
    canvasSecondary: "45, 212, 191",
    canvasTertiary: "34, 211, 238",
  },
  solaris: {
    id: "solaris",
    label: "Solaris Dusk",
    swatch: "from-amber-400 via-rose-500 to-violet-500",
    dot: "bg-amber-400",
    bgPrimary: "bg-[#090611]",
    bgSecondary: "bg-[#110a1e]",
    surface: "bg-[#181029]/75",
    surfaceBorder: "border-rose-500/20",
    accentText: "text-amber-400",
    accentTextAlt: "text-rose-400",
    gradientText: "from-amber-300 via-rose-400 to-violet-400",
    gradientBtn: "from-amber-500 via-rose-500 to-violet-600 hover:from-amber-400 hover:via-rose-400 hover:to-violet-500",
    gradientBadge: "from-amber-500 to-rose-600",
    glowShadow: "shadow-rose-500/25 hover:shadow-amber-400/35",
    orbA: "bg-rose-600/20",
    orbB: "bg-amber-500/15",
    orbC: "bg-violet-600/15",
    ringAccent: "hover:border-amber-400/50",
    pillBg: "bg-amber-500/10 border-amber-400/25 text-amber-300",
    timelineLine: "from-amber-400 via-rose-500 to-violet-500",
    glareColor: "rgba(251, 191, 36, 0.16)",
    canvasPrimary: "251, 191, 36",
    canvasSecondary: "244, 63, 94",
    canvasTertiary: "168, 85, 247",
  },
};

const ThemeContext = createContext({
  themeKey: "aurora",
  theme: THEMES.aurora,
  setThemeKey: () => {},
});

export function ThemeProvider({ children }) {
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem("rk_portfolio_theme");
      return saved && THEMES[saved] ? saved : "aurora";
    } catch {
      return "aurora";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("rk_portfolio_theme", themeKey);
    } catch {
      // Ignore storage failures
    }
  }, [themeKey]);

  const theme = THEMES[themeKey] || THEMES.aurora;

  return (
    <ThemeContext.Provider value={{ themeKey, theme, setThemeKey }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
