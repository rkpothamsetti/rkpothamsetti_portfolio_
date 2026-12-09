import React from "react";
import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function Footer() {
  const { theme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`relative ${theme.bgPrimary} border-t border-white/10 transition-colors duration-500`}>
      {/* Back to Top Button */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1, y: -4 }}
        className={`absolute -top-6 left-1/2 -translate-x-1/2 p-3 bg-gradient-to-r ${theme.gradientBtn} rounded-full shadow-lg ${theme.glowShadow} text-white`}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className={`text-2xl font-bold bg-gradient-to-r ${theme.gradientText} bg-clip-text text-transparent mb-2 inline-block`}
            >
              RK
            </a>
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Pothamsetti Radha Krishna. All rights reserved.
            </p>
          </div>

          {/* Made with Love */}
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <span>Crafted with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
            <span>in India</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/rkpothamsetti", label: "GitHub" },
              {
                icon: Linkedin,
                href: "https://www.linkedin.com/in/radha-krishna-pothamsetti/",
                label: "LinkedIn",
              },
              { icon: Mail, href: "mailto:radhapothamsetti@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white transition-colors"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
