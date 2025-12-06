import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Brain, Wrench, Database, Layout, 
  ChevronRight, Sparkles 
} from 'lucide-react';

const skillCategories = [
  {
    id: 'ml',
    name: 'AI & Machine Learning',
    icon: Brain,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'TensorFlow', level: 90 },
      { name: 'PyTorch', level: 85 },
      { name: 'Keras', level: 90 },
      { name: 'Scikit-learn', level: 92 },
      { name: 'Deep Learning', level: 88 },
      { name: 'NLP', level: 85 },
      { name: 'RAG Systems', level: 80 },
      { name: 'LangChain', level: 82 },
    ]
  },
  {
    id: 'programming',
    name: 'Programming',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 85 },
      { name: 'C', level: 80 },
      { name: 'SQL', level: 85 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'DSA', level: 88 },
    ]
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    icon: Layout,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Django', level: 88 },
      { name: 'Flask', level: 90 },
      { name: 'NumPy', level: 92 },
      { name: 'Pandas', level: 90 },
      { name: 'OpenCV', level: 85 },
      { name: 'MediaPipe', level: 82 },
      { name: 'Hugging Face', level: 80 },
    ]
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'Git/GitHub', level: 90 },
      { name: 'VS Code', level: 92 },
      { name: 'Jupyter', level: 90 },
      { name: 'Google Colab', level: 88 },
      { name: 'Kaggle', level: 85 },
      { name: 'Neo4j', level: 75 },
    ]
  },
  {
    id: 'core',
    name: 'Core CS Concepts',
    icon: Database,
    color: 'from-rose-500 to-red-500',
    skills: [
      { name: 'Data Structures', level: 88 },
      { name: 'Algorithms', level: 88 },
      { name: 'OOP', level: 90 },
      { name: 'DBMS', level: 85 },
      { name: 'OS', level: 80 },
      { name: 'Computer Networks', level: 78 },
    ]
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('ml');

  const currentCategory = skillCategories.find(c => c.id === activeCategory);

  return (
    <section id="skills" className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            Technical Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent applications and solving complex problems
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map(({ id, name, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`group flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === id
                  ? `bg-gradient-to-r ${color} text-white shadow-lg`
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-700/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{name}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 md:p-12"
        >
          <div className="flex items-center gap-3 mb-8">
            {currentCategory && (
              <>
                <div className={`p-3 rounded-xl bg-gradient-to-r ${currentCategory.color}`}>
                  <currentCategory.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{currentCategory.name}</h3>
              </>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {currentCategory?.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {skill.name}
                  </span>
                  <span className="text-slate-400 text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05 }}
                    className={`h-full rounded-full bg-gradient-to-r ${currentCategory.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 text-sm mb-4">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['MATLAB', 'Matplotlib', 'Seaborn', 'NLTK', 'LangSmith', 'Photoshop', 'Illustrator'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full text-sm text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}