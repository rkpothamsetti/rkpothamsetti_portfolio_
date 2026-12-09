import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Brain, Wrench, Database, Cpu, ChevronRight, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeContext";

const skillCategories = [
  {
    id: "languages",
    name: "Languages",
    shortName: "Code",
    icon: Code2,
    color: "from-sky-500 to-indigo-500",
    skills: [
      { name: "Python", level: 96 },
      { name: "SQL", level: 88 },
      { name: "TypeScript", level: 86 },
      { name: "JavaScript", level: 88 },
      { name: "C++", level: 84 },
      { name: "C", level: 82 },
    ],
  },
  {
    id: "backend",
    name: "Backend & Data",
    shortName: "Backend",
    icon: Database,
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "FastAPI & REST APIs", level: 92 },
      { name: "Flask", level: 88 },
      { name: "SQLAlchemy", level: 86 },
      { name: "React.js", level: 88 },
      { name: "PostgreSQL & MySQL", level: 85 },
      { name: "SQLite & MongoDB", level: 86 },
      { name: "Pandas & NumPy", level: 92 },
    ],
  },
  {
    id: "ml",
    name: "ML & Computer Vision",
    shortName: "ML / CV",
    icon: Cpu,
    color: "from-violet-500 to-purple-500",
    skills: [
      {
        name: "Supervised Learning",
        level: 92,
        subSkills: [
          "Linear Regression",
          "Logistic Regression",
          "KNN",
          "Decision Tree",
          "Random Forest",
          "XGBoost",
          "LightGBM",
          "CatBoost",
        ],
      },
      {
        name: "Unsupervised Learning",
        level: 86,
        subSkills: ["K-Means Clustering", "Hierarchical Clustering", "DBSCAN", "PCA", "Anomaly Detection"],
      },
      {
        name: "Deep Learning & Computer Vision",
        level: 88,
        subSkills: ["CNN", "RNN", "TensorFlow", "OpenCV", "YOLO"],
      },
      {
        name: "Scikit-learn & Feature Engineering",
        level: 92,
        subSkills: ["Scikit-learn", "Optuna Tuning", "Cross-Validation", "Feature Engineering"],
      },
    ],
  },
  {
    id: "llm",
    name: "LLM & Agents",
    shortName: "LLMs",
    icon: Brain,
    color: "from-cyan-500 via-indigo-500 to-fuchsia-500",
    skills: [
      { name: "LangGraph & Multi-Agent Systems", level: 92 },
      { name: "OpenAI & Gemini APIs", level: 94 },
      { name: "Claude & Qwen (Local LLMs)", level: 90 },
      { name: "RAG & FAISS Vector Search", level: 92 },
      { name: "LLM Evaluation & Rubrics", level: 88 },
      { name: "Structured Outputs & Prompts", level: 92 },
      { name: "Human-in-the-Loop Workflows", level: 89 },
      { name: "Whisper Audio Transcription", level: 85 },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Tools",
    shortName: "DevOps",
    icon: Wrench,
    color: "from-amber-500 to-orange-500",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "Docker", level: 86 },
      { name: "CI/CD Pipelines", level: 85 },
    ],
  },
];

const extraSkillNotes = {
  "Claude Code": "Agentic CLI workflows for rapid prototyping, refactoring, and test generation.",
  Cursor: "AI-assisted full-stack development and multi-file architecture edits.",
  Embeddings: "Dense semantic representations and hybrid re-ranking for FAISS retrieval.",
  Remotion: "Programmatic video rendering and motion graphics inside BearStudio.",
  "BDD / Jest": "Automated behavioral scenario generation and CI/CD test execution at AUNIX AI.",
  "YOLOv11 OCR": "Vehicle detection, traffic violation analysis, and plate OCR in Nigha AI.",
  "Qwen3-4B": "Fully offline local open-weight LLM inference powering multi-agent desktop workflows.",
};

export default function Skills() {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState("languages");
  const [selectedExtra, setSelectedExtra] = useState(null);

  const currentCategory = skillCategories.find((c) => c.id === activeCategory);

  return (
    <section id="skills" className={`relative py-28 ${theme.bgPrimary} overflow-hidden transition-colors duration-500`}>
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ${theme.orbC} rounded-full blur-3xl`} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className={`inline-flex items-center gap-2 ${theme.accentText} font-semibold tracking-wider uppercase text-sm mb-4`}>
            <Sparkles className="w-4 h-4" />
            Technical Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Skills &amp; Technologies</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Production stack spanning multi-agent LLM orchestration, measured RAG retrieval, backend APIs, and classical ML
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {skillCategories.map(({ id, name, shortName, icon: Icon, color }) => (
            <button
              key={id}
              type="button"
              aria-label={name}
              onClick={() => setActiveCategory(id)}
              className={`group flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === id
                  ? `bg-gradient-to-r ${color} text-white shadow-lg`
                  : `${theme.surface} text-slate-400 hover:text-white border ${theme.surfaceBorder} ${theme.ringAccent}`
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="sm:hidden text-xs">{shortName}</span>
              <span className="hidden sm:inline">{name}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className={`${theme.surface} border ${theme.surfaceBorder} backdrop-blur-xl rounded-3xl p-7 md:p-12 shadow-2xl`}
        >
          <div className="flex items-center gap-3 mb-8">
            {currentCategory && (
              <>
                <div className={`p-3 rounded-xl bg-gradient-to-r ${currentCategory.color} shadow-lg`}>
                  <currentCategory.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{currentCategory.name}</h3>
                  <p className="text-xs text-slate-400">{currentCategory.skills.length} core competencies</p>
                </div>
              </>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {currentCategory?.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
                className="group p-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium flex items-center gap-1.5">
                    <ChevronRight className={`w-4 h-4 ${theme.accentText} opacity-60 group-hover:translate-x-0.5 group-hover:opacity-100 transition-all`} />
                    {skill.name}
                  </span>
                  <span className="text-slate-400 text-sm font-mono">{skill.level}%</span>
                </div>
                <div className="h-2.5 bg-black/40 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.75, delay: index * 0.04, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r ${currentCategory.color}`}
                  />
                </div>
                {skill.subSkills && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {skill.subSkills.map((sub) => (
                      <span
                        key={sub}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-300"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Quick Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-400 text-sm mb-4">AI workflow &amp; specialized tooling (click any badge):</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {Object.keys(extraSkillNotes).map((skill) => {
              const isSelected = selectedExtra === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setSelectedExtra(isSelected ? null : skill)}
                  className={`px-4 py-2 rounded-full text-sm transition-all border ${
                    isSelected
                      ? `bg-gradient-to-r ${theme.gradientBadge} text-white border-transparent shadow-lg`
                      : `${theme.surface} ${theme.surfaceBorder} text-slate-300 hover:text-white ${theme.ringAccent}`
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
          {selectedExtra && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-4 inline-block max-w-xl px-5 py-3 rounded-2xl ${theme.surface} border ${theme.surfaceBorder} text-sm text-slate-200`}
            >
              <span className={`font-semibold ${theme.accentText}`}>{selectedExtra}: </span>
              {extraSkillNotes[selectedExtra]}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
