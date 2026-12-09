import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Trophy,
  Users,
  Calendar,
  Briefcase,
  Sparkles,
} from "lucide-react";
import Tilt3D from "@/components/ui/Tilt3D";
import { useTheme } from "./ThemeContext";

const timelineItems = [
  {
    year: "Jan 2026 – Jul 2026",
    title: "AI Engineer Intern",
    organization: "AUNIX AI",
    description:
      "Built a multi-step LLM agent pipeline (LangGraph, OpenAI, Gemini) converting workflow definitions into BDD scenarios and Jest tests — cutting manual test-authoring effort by 80%+ with human-approval gates and a Python CLI integrated with CI/CD.",
    icon: Briefcase,
    type: "experience",
    color: "from-cyan-500 to-indigo-500",
  },
  {
    year: "2026",
    title: "1st Place — The Lazarus Missions: Nuclear Winter",
    organization: "National ML Hackathon",
    description:
      "Won 1st Place nationally across Classical ML, Deep Learning, NLP, and Generative AI problem tracks.",
    icon: Trophy,
    type: "achievement",
    color: "from-amber-500 to-orange-500",
  },
  {
    year: "2026",
    title: "Flipkart GRiDLock 2.0 & ET-AI Hackathon Semifinalist",
    organization: "Team Leader (Top 1,600 / 35,000+ & Top 100)",
    description:
      "Led team into the Semifinals of Flipkart GRiDLock 2.0 (top 1,600 of 35,000+ teams) with Nigha AI and ET-AI Hackathon 2026 (Top 100 teams).",
    icon: Award,
    type: "achievement",
    color: "from-rose-500 to-pink-500",
  },
  {
    year: "Aug 2023 – May 2027",
    title: "B.Tech in Electrical Engineering (Circuital Branch)",
    organization: "National Institute of Technology (NIT) Durgapur",
    description:
      "Final-year undergraduate with CGPA 8.33/10, pairing core circuital engineering with AI agents, RAG retrieval systems, and full-stack software.",
    icon: GraduationCap,
    type: "education",
    color: "from-emerald-500 to-teal-500",
  },
  {
    year: "2023 – Present",
    title: "Treasurer",
    organization: "IEEE Student Branch, NIT Durgapur",
    description:
      "Led 3+ technical projects and co-organized 5+ technical events engaging 200+ participants across campus.",
    icon: Users,
    type: "leadership",
    color: "from-violet-500 to-fuchsia-500",
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "experience", label: "Experience" },
  { id: "achievement", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
];

const activities = [
  { label: "🏆 National Hackathon Winner", note: "1st Place at The Lazarus Missions: Nuclear Winter across Classical ML, DL, NLP & GenAI." },
  { label: "🚀 Team Leader (GRiDLock & ET-AI)", note: "Led engineering teams to Top 1,600 / 35,000+ in Flipkart GRiDLock 2.0 and Top 100 in ET-AI 2026." },
  { label: "⚡ IEEE SB Treasurer", note: "Managed chapter initiatives, led 3+ technical projects, and co-organized 5+ events for 200+ participants." },
  { label: "💻 Open-Source Builder", note: "31+ public repositories on GitHub covering LLM agents, RAG evaluation, and computer vision." },
];

export default function Journey() {
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedActivity, setSelectedActivity] = useState(null);

  const visibleItems =
    activeFilter === "all" ? timelineItems : timelineItems.filter((item) => item.type === activeFilter);

  return (
    <section id="journey" className={`relative py-28 ${theme.bgPrimary} overflow-hidden transition-colors duration-500`}>
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className={`absolute top-1/4 right-0 w-96 h-96 ${theme.orbB} rounded-full blur-3xl`} />
      <div className={`absolute bottom-1/4 left-0 w-96 h-96 ${theme.orbA} rounded-full blur-3xl`} />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className={`inline-flex items-center gap-2 ${theme.accentText} font-semibold tracking-wider uppercase text-sm mb-4`}>
            <Sparkles className="w-4 h-4" />
            My Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Experience, Education &amp; Milestones</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
            Industry AI engineering internship, national hackathon wins, and IEEE technical leadership
          </p>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === f.id
                    ? `bg-gradient-to-r ${theme.gradientBadge} text-white shadow-lg`
                    : `${theme.surface} border ${theme.surfaceBorder} text-slate-400 hover:text-white`
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b ${theme.timelineLine} hidden md:block opacity-60`}
          />

          <div className="space-y-12">
            {visibleItems.map((item, index) => (
              <motion.div
                key={`${item.title}-${item.year}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* 3D Content Card */}
                <div className={`flex-1 w-full ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <Tilt3D maxTilt={6} scale={1.02} glareColor={theme.glareColor} className="rounded-2xl">
                    <div
                      className={`inline-block w-full ${theme.surface} border ${theme.surfaceBorder} ${theme.ringAccent} rounded-2xl p-6 transition-colors backdrop-blur-md`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${item.color} text-white mb-3`}
                      >
                        <Calendar className="w-3 h-3" />
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                      <p className={`${theme.accentText} font-medium mb-3`}>{item.organization}</p>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </Tilt3D>
                </div>

                {/* Center Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 6 }}
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-xl font-semibold text-white mb-5">Leadership &amp; Recognition</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {activities.map((activity) => {
              const active = selectedActivity?.label === activity.label;
              return (
                <button
                  key={activity.label}
                  type="button"
                  onClick={() => setSelectedActivity(active ? null : activity)}
                  className={`px-5 py-3 rounded-xl transition-all border ${
                    active
                      ? `bg-gradient-to-r ${theme.gradientBadge} text-white border-transparent shadow-lg`
                      : `${theme.surface} ${theme.surfaceBorder} text-slate-300 ${theme.ringAccent} hover:text-white`
                  }`}
                >
                  {activity.label}
                </button>
              );
            })}
          </div>
          {selectedActivity && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-4 inline-block px-5 py-2.5 rounded-xl ${theme.surface} border ${theme.surfaceBorder} text-sm text-slate-300`}
            >
              {selectedActivity.note}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
