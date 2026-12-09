import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Cpu,
  ShieldCheck,
  Layers,
  X,
  CheckCircle2,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Tilt3D from "@/components/ui/Tilt3D";
import { useTheme } from "./ThemeContext";

const projects = [
  {
    id: 1,
    title: "BearStudio",
    subtitle: "Local AI Agents That Edit Your Videos",
    description:
      "A Windows desktop app that turns raw talking-head footage into edited Reels/Shorts or YouTube videos (9:16 or 16:9) with captions, on-screen cards, brand logos, and sound design — running fully offline on a laptop CPU.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&auto=format&fit=crop",
    tech: ["Electron", "React 19", "TypeScript", "Whisper", "Qwen3-4B", "FFmpeg", "Remotion", "Vitest"],
    metrics: [
      { icon: Bot, label: "Multi-Agent Crew", value: "6 Agents" },
      { icon: Cpu, label: "Execution", value: "100% Offline" },
    ],
    highlights: [
      "Designed a 6-agent crew (Transcript, Director, Critic, Logo, Producer, QA) powered by one local open-weight Qwen3-4B model.",
      "Critic agent rejects invented facts and poor pacing while QA inspects the render and feeds fixes back until the edit passes.",
      "Shipped one-click Quick Edit, chat-driven Guided Edit (3 visual directions), multilingual English captions (Telugu, Hindi, mixed speech), and pinned checksummed model binaries.",
    ],
    github: "https://github.com/rkpothamsetti",
    liveUrl: "https://pkrnganesh.github.io/bearstudio",
    gradient: "from-violet-500 to-fuchsia-500",
    accentClass: "text-fuchsia-400",
  },
  {
    id: 2,
    title: "JobMatch RAG",
    subtitle: "Resume-to-Job Semantic Search",
    description:
      "A Dockerized RAG pipeline embedding job postings into a FAISS index with metadata filtering and re-ranking, paired with an LLM assistant returning structured JSON and a quantitative retrieval evaluation harness.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&auto=format&fit=crop",
    tech: ["Python", "FastAPI", "FAISS", "OpenAI", "LangGraph", "Docker"],
    metrics: [
      { icon: TrendingUp, label: "Eval Metrics", value: "Hit@k & MRR" },
      { icon: ShieldCheck, label: "Judge", value: "Rubric LLM" },
    ],
    highlights: [
      "Built a FAISS semantic retrieval pipeline with metadata filtering and re-ranking for accurate resume-to-role matching.",
      "Served structured JSON recommendations via a containerized FastAPI microservice orchestrated with LangGraph.",
      "Implemented an evaluation harness measuring hit-rate@k and MRR alongside a rubric-based LLM judge to compare chunking and embedding strategies.",
    ],
    github: "https://github.com/rkpothamsetti",
    liveUrl: null,
    gradient: "from-cyan-500 to-indigo-500",
    accentClass: "text-cyan-400",
  },
  {
    id: 3,
    title: "Nigha AI",
    subtitle: "Traffic Enforcement Decision-Support Platform",
    description:
      "A full-stack computer vision platform integrating vehicle detection, violation analysis, OCR, and structured evidence generation with human-in-the-loop officer review persisted in a relational database.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&auto=format&fit=crop",
    tech: ["Python", "FastAPI", "SQLAlchemy", "React.js", "YOLOv11", "OpenCV"],
    metrics: [
      { icon: TrendingUp, label: "Detection F1", value: "~0.71" },
      { icon: Sparkles, label: "GRiDLock 2.0", value: "Semifinalist" },
    ],
    highlights: [
      "Engineered FastAPI backend pipelines combining YOLOv11 vehicle detection, OpenCV violation analysis, OCR, and evidence packaging.",
      "Built a React.js decision-support frontend enabling officers to review, validate, and annotate flagged incidents.",
      "Persisted human-in-the-loop officer feedback in SQLAlchemy relational tables to power live analytics dashboards (Top 1,600 of 35,000+ teams in Flipkart GRiDLock 2.0).",
    ],
    github: "https://github.com/rkpothamsetti/Nigha-AI",
    liveUrl: null,
    gradient: "from-emerald-500 to-teal-500",
    accentClass: "text-emerald-400",
  },
  {
    id: 4,
    title: "CivicSage AI",
    subtitle: "Full-Stack Civic Intelligence Web App",
    description:
      "An AI-powered civic assistance and issue-analysis web platform deployed on Vercel, designed to streamline public grievance routing and intelligent information access.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop",
    tech: ["Python", "React", "AI Agents", "REST APIs", "Vercel"],
    metrics: [
      { icon: ExternalLink, label: "Deployment", value: "Live App" },
      { icon: Layers, label: "Architecture", value: "Full-Stack" },
    ],
    highlights: [
      "Shipped end-to-end civic intelligence web application hosted on Vercel with modern responsive UI.",
      "Structured automated classification and summarization workflows for citizen queries and reports.",
      "Open-source repository maintained with clean modular frontend and API integration.",
    ],
    github: "https://github.com/rkpothamsetti/CivicSage-AI",
    liveUrl: "https://civic-sage-ai.vercel.app",
    gradient: "from-amber-500 to-rose-500",
    accentClass: "text-amber-400",
  },
];

export default function Projects() {
  const { theme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className={`relative py-28 ${theme.bgSecondary} overflow-hidden transition-colors duration-500`}>
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className={`absolute -top-40 -right-40 w-96 h-96 ${theme.orbB} rounded-full blur-3xl`} />
      <div className={`absolute -bottom-40 -left-40 w-96 h-96 ${theme.orbA} rounded-full blur-3xl`} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className={`inline-flex items-center gap-2 ${theme.accentText} font-semibold tracking-wider uppercase text-sm mb-4`}>
            <Sparkles className="w-4 h-4" />
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Projects That Make an Impact</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Multi-agent desktop apps, measured RAG retrieval engines, and computer vision platforms built end to end
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              {/* 3D Interactive Project Card */}
              <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <Tilt3D maxTilt={8} scale={1.02} glareColor={theme.glareColor} className="rounded-3xl">
                  <div className="relative group rounded-3xl">
                    <div
                      className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl opacity-25 group-hover:opacity-45 blur-md transition-opacity duration-500`}
                    />
                    <div
                      onClick={() => setSelectedProject(project)}
                      className={`relative overflow-hidden rounded-3xl ${theme.surface} border ${theme.surfaceBorder} cursor-pointer`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050711]/95 via-[#050711]/25 to-transparent" />

                      {/* Overlay Actions */}
                      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full text-white text-sm font-medium hover:bg-white/20 transition-colors"
                        >
                          <Layers className="w-4 h-4" />
                          Architecture
                        </button>
                        <div className="flex items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1.5 px-3.5 py-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-medium hover:bg-white/25 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Live
                            </a>
                          )}
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1.5 px-3.5 py-2 bg-black/45 backdrop-blur-md border border-white/15 rounded-full text-white text-sm font-medium hover:bg-black/65 transition-colors"
                          >
                            <Github className="w-4 h-4" />
                            Code
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3D>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <span
                  className={`inline-block px-4 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${project.gradient} text-white mb-4`}
                >
                  Project {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</h3>
                <p className={`text-lg font-medium bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-4`}>
                  {project.subtitle}
                </p>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">{project.description}</p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-4 mb-6">
                  {project.metrics.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className={`flex items-center gap-3 px-4 py-3 ${theme.surface} border ${theme.surfaceBorder} rounded-xl`}
                    >
                      <Icon className={`w-5 h-5 ${project.accentClass}`} />
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider">{label}</p>
                        <p className="text-lg font-bold text-white">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 ${theme.surface} border ${theme.surfaceBorder} rounded-lg text-sm text-slate-300`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <Button
                      asChild
                      className={`bg-gradient-to-r ${project.gradient} hover:opacity-90 text-white font-medium px-6 py-3 h-12 rounded-xl shadow-lg`}
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  <Button
                    asChild
                    className={`${
                      project.liveUrl
                        ? `bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 ${theme.ringAccent} text-slate-200 hover:text-white`
                        : `bg-gradient-to-r ${project.gradient} hover:opacity-90 text-white shadow-lg`
                    } font-medium px-6 py-3 h-12 rounded-xl`}
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                  <Button
                    onClick={() => setSelectedProject(project)}
                    className={`bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 ${theme.ringAccent} text-slate-200 hover:text-white font-medium px-6 py-3 h-12 rounded-xl`}
                  >
                    <Layers className="w-4 h-4 mr-2" />
                    Case Study
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-2xl rounded-3xl ${theme.bgSecondary} border ${theme.surfaceBorder} p-6 sm:p-8 shadow-2xl`}
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${selectedProject.gradient} text-white mb-3`}
              >
                {selectedProject.subtitle}
              </span>
              <h3 className="text-3xl font-bold text-white mb-3">{selectedProject.title}</h3>
              <p className="text-slate-300 leading-relaxed mb-6">{selectedProject.description}</p>

              <h4 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${theme.accentText}`}>
                Engineering Highlights
              </h4>
              <ul className="space-y-3 mb-6">
                {selectedProject.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${selectedProject.accentClass}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {selectedProject.liveUrl && (
                    <Button
                      asChild
                      className="bg-white/10 hover:bg-white/20 border border-white/15 text-white px-4 py-2.5 rounded-xl"
                    >
                      <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        Live
                      </a>
                    </Button>
                  )}
                  <Button
                    asChild
                    className={`bg-gradient-to-r ${selectedProject.gradient} text-white px-5 py-2.5 rounded-xl`}
                  >
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
