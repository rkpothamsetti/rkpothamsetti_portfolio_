import React, { useState, useEffect } from "react";
import { Menu, X, FileText, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { THEMES, useTheme } from "./ThemeContext";
import ResumeModal from "./ResumeModal";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [resumeOpen, setResumeOpen] = useState(false);
  const { themeKey, theme, setThemeKey } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.querySelector(navLinks[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? `${theme.bgPrimary}/90 backdrop-blur-xl shadow-2xl border-b border-white/10`
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="relative group flex items-center gap-2.5"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src="/images/profile.jpg"
                alt="RK"
                className="w-9 h-9 rounded-xl object-cover object-top border border-white/20"
              />
              <span
                className={`text-2xl font-bold bg-gradient-to-r ${theme.gradientText} bg-clip-text text-transparent`}
              >
                RK
              </span>
              <span
                className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${theme.swatch} group-hover:w-full transition-all duration-300`}
              />
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-2 py-1 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${
                      isActive ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${theme.swatch} opacity-20 border border-white/15`}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Actions: Theme Switcher + Resume */}
            <div className="hidden md:flex items-center gap-3">
              {/* Theme Palette Picker */}
              <div
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10"
                title="Switch Color Theme"
              >
                <Palette className="w-3.5 h-3.5 text-slate-400 mr-0.5" />
                {Object.values(THEMES).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeKey(t.id)}
                    aria-label={`Switch to ${t.label} theme`}
                    title={t.label}
                    className={`w-4 h-4 rounded-full bg-gradient-to-tr ${t.swatch} transition-transform ${
                      themeKey === t.id
                        ? "scale-125 ring-2 ring-white ring-offset-2 ring-offset-[#050711]"
                        : "opacity-60 hover:opacity-100 hover:scale-110"
                    }`}
                  />
                ))}
              </div>

              <Button
                className={`bg-gradient-to-r ${theme.gradientBtn} text-white font-medium px-5 py-2 rounded-full shadow-lg ${theme.glowShadow} transition-all duration-300`}
                onClick={() => setResumeOpen(true)}
              >
                <FileText className="w-4 h-4 mr-2" />
                Resume
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden ${theme.bgSecondary}/95 backdrop-blur-xl border-t border-white/10 overflow-hidden`}
            >
              <div className="px-6 py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className={`block w-full text-left px-4 py-3 rounded-xl transition-all ${
                      activeSection === link.href
                        ? "bg-white/10 text-white font-medium"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </motion.button>
                ))}

                {/* Mobile Theme Switcher */}
                <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 mt-2">
                  <span className="text-sm text-slate-300 flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Color Theme
                  </span>
                  <div className="flex items-center gap-2">
                    {Object.values(THEMES).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setThemeKey(t.id)}
                        aria-label={`Switch to ${t.label} theme`}
                        className={`w-5 h-5 rounded-full bg-gradient-to-tr ${t.swatch} ${
                          themeKey === t.id ? "ring-2 ring-white scale-110" : "opacity-60"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <Button
                  onClick={() => {
                    setIsOpen(false);
                    setResumeOpen(true);
                  }}
                  className={`w-full mt-4 bg-gradient-to-r ${theme.gradientBtn} text-white font-medium py-3 rounded-xl`}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Preview & Download Resume
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
