import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Cpu, Trophy, Copy, Check, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import Tilt3D from "@/components/ui/Tilt3D";
import Hero3DCanvas from "./Hero3DCanvas";
import { useTheme } from "./ThemeContext";
import { toast } from "sonner";

const roles = [
  "AI Engineer Intern & Multi-Agent Systems Builder",
  "RAG Pipelines, LLM Evaluation & Full-Stack AI",
  "1st Place National ML Hackathon Winner",
];

export default function Hero() {
  const { theme } = useTheme();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("radhapothamsetti@gmail.com");
      setCopiedEmail(true);
      toast.success("Email copied: radhapothamsetti@gmail.com");
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = "mailto:radhapothamsetti@gmail.com";
    }
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${theme.bgPrimary} pt-24 pb-20`}
    >
      {/* Ambient Theme Glows & Grid */}
      <div className="absolute inset-0">
        <div className={`absolute top-1/4 -left-32 w-96 h-96 ${theme.orbA} rounded-full blur-3xl animate-pulse`} />
        <div className={`absolute bottom-1/4 -right-32 w-96 h-96 ${theme.orbB} rounded-full blur-3xl animate-pulse`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] ${theme.orbC} rounded-full blur-3xl`} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:90px_90px]" />
      </div>

      {/* Interactive 3D Neural Polyhedron Canvas */}
      <Hero3DCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`inline-flex items-center gap-2.5 px-4 py-2 border rounded-full mb-7 backdrop-blur-md ${theme.pillBg}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-sm font-medium">AI Engineer Intern @ AUNIX AI • NIT Durgapur &apos;27</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold text-white mb-5 tracking-tight leading-[1.1]">
                Hi, I&apos;m{" "}
                <span className="relative inline-block">
                  <span
                    className={`bg-gradient-to-r ${theme.gradientText} bg-clip-text text-transparent animate-gradient`}
                  >
                    Radha Krishna
                  </span>
                  <Sparkles className={`absolute -top-3 -right-6 w-6 h-6 ${theme.accentText} animate-pulse`} />
                </span>
              </h1>
            </motion.div>

            {/* Rotating Tagline */}
            <motion.div
              key={roleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-xl sm:text-2xl text-slate-300 font-light mb-5 min-h-[2rem]"
            >
              {roles[roleIndex]}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-9 leading-relaxed"
            >
              I build AI agents, multi-agent workflows, and automated testing pipelines using{" "}
              <span className={`${theme.accentText} font-medium`}>LangChain, LangGraph &amp; Python</span> — working
              with OpenAI, Claude, and Gemini to turn ideas into{" "}
              <span className={`${theme.accentTextAlt} font-medium`}>reliable, working software</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-10"
            >
              <Button
                onClick={() => scrollToSection("#projects")}
                className={`group bg-gradient-to-r ${theme.gradientBtn} text-white font-semibold px-8 py-4 h-14 text-base rounded-2xl shadow-xl ${theme.glowShadow} transition-all duration-300`}
              >
                View My Work
                <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollToSection("#contact")}
                className={`bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 ${theme.ringAccent} text-slate-200 hover:text-white font-semibold px-8 py-4 h-14 text-base rounded-2xl transition-all duration-300 backdrop-blur-md`}
              >
                Get In Touch
              </Button>
            </motion.div>

            {/* Social & Quick Copy Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <motion.a
                href="https://github.com/rkpothamsetti"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 ${theme.ringAccent} rounded-xl text-slate-300 hover:text-white text-sm transition-all`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/radha-krishna-pothamsetti/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 ${theme.ringAccent} rounded-xl text-slate-300 hover:text-white text-sm transition-all`}
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a
                href="mailto:radhapothamsetti@gmail.com"
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 ${theme.ringAccent} rounded-xl text-slate-300 hover:text-white text-sm transition-all`}
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </motion.a>
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 ${theme.ringAccent} rounded-xl text-slate-300 hover:text-white text-sm transition-all`}
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedEmail ? "Copied!" : "Copy Email"}</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Portrait & Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center"
          >
            <Tilt3D
              maxTilt={11}
              scale={1.03}
              glareColor={theme.glareColor}
              className="w-full max-w-sm rounded-3xl"
            >
              <div
                className={`relative rounded-3xl ${theme.surface} border ${theme.surfaceBorder} backdrop-blur-xl p-4 shadow-2xl preserve-3d`}
              >
                {/* Glow Halo Behind Frame */}
                <div
                  className={`absolute -inset-1 rounded-3xl bg-gradient-to-tr ${theme.swatch} opacity-25 blur-xl -z-10`}
                />

                {/* Portrait Image */}
                <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src="/images/profile.jpg"
                    alt="Pothamsetti Radha Krishna"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050711]/90 via-transparent to-transparent" />

                  {/* Bottom Nameplate inside Card */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-300">NIT Durgapur</p>
                      <p className="text-lg font-bold text-white">Radha Krishna</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${theme.gradientBadge} text-white shadow-lg`}
                    >
                      CGPA 8.33
                    </span>
                  </div>
                </div>

                {/* Floating 3D Telemetry Chips */}
                <div className="grid grid-cols-3 gap-2 mt-3" style={{ transform: "translateZ(26px)" }}>
                  <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-center">
                    <Briefcase className={`w-4 h-4 mx-auto mb-1 ${theme.accentText}`} />
                    <p className="text-sm font-bold text-white">80%+</p>
                    <p className="text-[11px] text-slate-400">Effort Cut</p>
                  </div>
                  <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-center">
                    <Trophy className={`w-4 h-4 mx-auto mb-1 ${theme.accentTextAlt}`} />
                    <p className="text-sm font-bold text-white">1st</p>
                    <p className="text-[11px] text-slate-400">ML Winner</p>
                  </div>
                  <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-center">
                    <Cpu className={`w-4 h-4 mx-auto mb-1 ${theme.accentText}`} />
                    <p className="text-sm font-bold text-white">31+</p>
                    <p className="text-[11px] text-slate-400">GitHub Repos</p>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection("#about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span className="text-[11px] font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-9 border-2 border-white/15 rounded-full flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`w-1.5 h-1.5 rounded-full ${theme.dot}`}
            />
          </div>
        </motion.div>
      </motion.button>
    </section>
  );
}
