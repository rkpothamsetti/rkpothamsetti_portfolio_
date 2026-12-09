import React from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Trophy, Briefcase, Brain, Code2 } from "lucide-react";
import Tilt3D from "@/components/ui/Tilt3D";
import { useTheme } from "./ThemeContext";

const highlights = [
  { icon: Briefcase, label: "AI Engineer Intern", value: "AUNIX AI" },
  { icon: Brain, label: "Test Authoring Cut", value: "80%+" },
  { icon: Trophy, label: "National ML Hackathon", value: "1st Place" },
  { icon: Code2, label: "Public GitHub Repos", value: "31+" },
];

export default function About() {
  const { theme } = useTheme();

  return (
    <section id="about" className={`relative py-28 ${theme.bgSecondary} overflow-hidden transition-colors duration-500`}>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className={`absolute -top-40 right-0 w-96 h-96 ${theme.orbA} rounded-full blur-3xl`} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - 3D Portrait & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* 3D Profile Image Container */}
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${theme.swatch} rounded-3xl rotate-3 opacity-25 blur-md`}
              />
              <Tilt3D maxTilt={8} scale={1.02} glareColor={theme.glareColor} className="rounded-3xl">
                <div className={`relative ${theme.surface} border ${theme.surfaceBorder} rounded-3xl p-2.5 shadow-2xl preserve-3d`}>
                  <div className="aspect-[4/5] rounded-2xl bg-slate-900 overflow-hidden relative">
                    <img
                      src="/images/profile.jpg"
                      alt="Pothamsetti Radha Krishna portrait"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div>
                        <p className="text-white font-semibold text-base">Pothamsetti Radha Krishna</p>
                        <p className={`text-xs ${theme.accentText}`}>B.Tech Electrical Engineering • NIT Durgapur</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3D>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className={`absolute -bottom-5 -right-4 sm:-right-6 bg-gradient-to-r ${theme.gradientBadge} text-white px-5 py-3 rounded-2xl shadow-xl ${theme.glowShadow} z-30`}
              >
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  <span className="font-semibold">NIT Durgapur • 8.33</span>
                </div>
              </motion.div>
            </div>

            {/* 3D Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-12">
              {highlights.map(({ icon: Icon, label, value }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Tilt3D maxTilt={10} scale={1.03} glareColor={theme.glareColor} className="rounded-2xl">
                    <div
                      className={`${theme.surface} border ${theme.surfaceBorder} ${theme.ringAccent} rounded-2xl p-5 text-center transition-colors backdrop-blur-md`}
                    >
                      <Icon className={`w-6 h-6 ${theme.accentText} mx-auto mb-2`} />
                      <p className="text-2xl font-bold text-white">{value}</p>
                      <p className="text-sm text-slate-400">{label}</p>
                    </div>
                  </Tilt3D>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className={`inline-block ${theme.accentText} font-semibold tracking-wider uppercase text-sm mb-4`}>
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Building Useful AI,{" "}
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.gradientText}`}>
                One Workflow at a Time
              </span>
            </h2>

            <div className="space-y-5 text-slate-300 text-lg leading-relaxed">
              <p>
                I&apos;m a final-year Electrical Engineering student at{" "}
                <span className={`${theme.accentText} font-medium`}>NIT Durgapur</span> (8.33 CGPA) who enjoys
                turning AI ideas into simple, working products.
              </p>
              <p>
                During my internship at <span className="text-white font-medium">AUNIX AI</span>, I worked with{" "}
                <span className={`${theme.accentTextAlt} font-medium`}>LangChain and LangGraph</span>, explored{" "}
                <span className="text-white font-medium">OpenAI, Claude, and Gemini</span> (with Cursor as my coding
                helper), and built multi-agent workflows along with workflow testing automation and unit testing.
              </p>
              <p>
                Outside of internships, I won{" "}
                <span className="text-white font-medium">1st place at a national ML hackathon</span> (The Lazarus
                Missions: Nuclear Winter), reached the semifinals of{" "}
                <span className="text-white font-medium">Flipkart GRiDLock 2.0 &amp; ET-AI 2026</span>, and serve as
                Treasurer of the <span className={`${theme.accentText} font-medium`}>IEEE Student Branch</span> at NIT
                Durgapur.
              </p>
            </div>

            {/* Location & Status */}
            <div className="flex flex-wrap items-center gap-6 mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className={`w-5 h-5 ${theme.accentText}`} />
                <span>Durgapur, West Bengal, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-400 font-medium">Open to AI Engineer &amp; Full-Stack roles</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
