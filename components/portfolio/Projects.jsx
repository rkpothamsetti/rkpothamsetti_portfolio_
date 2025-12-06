import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: 'EchoSign',
    subtitle: 'Real-Time Sign Language Recognition',
    description: 'An AI-powered system that translates 26+ American and Mexican sign language gestures into speech in real-time, making communication accessible for the hearing impaired.',
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=800&auto=format&fit=crop',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'Keras'],
    metrics: [
      { icon: TrendingUp, label: 'Accuracy', value: '97%' },
      { icon: Zap, label: 'Latency Reduction', value: '40%' },
    ],
    github: 'https://github.com',
    gradient: 'from-violet-600 to-purple-600',
    accent: 'violet',
  },
  {
    id: 2,
    title: 'PropVision',
    subtitle: 'Price Insight Engine',
    description: 'A full-stack ML web application that predicts Bangalore housing prices using Linear Regression with optimized preprocessing and feature engineering.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop',
    tech: ['Python', 'Flask', 'Scikit-learn', 'HTML/CSS', 'JavaScript'],
    metrics: [
      { icon: TrendingUp, label: 'Model Accuracy', value: '92%' },
      { icon: Zap, label: 'Real-time Prediction', value: 'Yes' },
    ],
    github: 'https://github.com',
    gradient: 'from-blue-600 to-cyan-600',
    accent: 'blue',
  },
  {
    id: 3,
    title: 'ShopVerse',
    subtitle: 'E-Commerce Web Application',
    description: 'A full-featured e-commerce platform built from scratch with Django, featuring 20+ product categories, secure authentication, and a robust cart system.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop',
    tech: ['Python', 'Django', 'SQLite', 'HTML/CSS', 'JavaScript'],
    metrics: [
      { icon: Users, label: 'Concurrent Users', value: '50+' },
      { icon: Zap, label: 'Query Performance', value: '+30%' },
    ],
    github: 'https://github.com',
    gradient: 'from-emerald-600 to-green-600',
    accent: 'emerald',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 bg-slate-900 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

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
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Projects That Make an Impact
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            End-to-end solutions from concept to deployment, solving real-world problems with AI and modern web technologies
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative group ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-3xl rotate-2 opacity-20 group-hover:rotate-3 group-hover:opacity-30 transition-all duration-500`} />
                <div className="relative overflow-hidden rounded-3xl bg-slate-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                  
                  {/* Overlay Actions */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium hover:bg-white/20 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${project.gradient} text-white mb-4`}>
                  Project {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className={`text-lg font-medium bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent mb-4`}>
                  {project.subtitle}
                </p>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-4 mb-6">
                  {project.metrics.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3 px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl">
                      <Icon className={`w-5 h-5 text-${project.accent}-400`} />
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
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
                      className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-4">
                  <Button
                    asChild
                    className={`bg-gradient-to-r ${project.gradient} hover:opacity-90 text-white font-medium px-6 py-5 rounded-xl`}
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}