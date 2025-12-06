import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Award, Code2, Brain, Zap } from 'lucide-react';

const highlights = [
  { icon: Brain, label: 'ML Models Built', value: '5+' },
  { icon: Code2, label: 'DSA Problems Solved', value: '250+' },
  { icon: Award, label: 'Model Accuracy', value: '97%' },
  { icon: Zap, label: 'Projects Deployed', value: '3+' },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 bg-slate-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      <div className="absolute -top-40 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Profile Image Container */}
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-3xl rotate-6 opacity-20 blur-sm" />
              <div className="relative bg-gradient-to-tr from-slate-800 to-slate-700 rounded-3xl p-2">
                <div className="aspect-[4/5] rounded-2xl bg-slate-800 overflow-hidden flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center">
                      <span className="text-5xl font-bold text-white">RK</span>
                    </div>
                    <p className="text-slate-400 text-sm">Radha Krishna</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-2xl shadow-xl shadow-blue-500/25"
              >
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  <span className="font-semibold">NIT Durgapur</span>
                </div>
              </motion.div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-12">
              {highlights.map(({ icon: Icon, label, value }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 text-center hover:border-blue-500/30 transition-colors"
                >
                  <Icon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="text-sm text-slate-400">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4">
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Crafting Intelligence,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                One Algorithm at a Time
              </span>
            </h2>
            
            <div className="space-y-5 text-slate-300 text-lg leading-relaxed">
              <p>
                I'm an <span className="text-white font-medium">AI and Machine Learning enthusiast</span> currently 
                pursuing B.Tech in Electrical Engineering at <span className="text-blue-400">NIT Durgapur</span> with 
                a CGPA of 8.56.
              </p>
              <p>
                My passion lies in developing end-to-end ML solutions that solve real-world problems. From building 
                a <span className="text-cyan-400">sign language recognition system with 97% accuracy</span> to 
                creating price prediction engines, I thrive on transforming data into actionable intelligence.
              </p>
              <p>
                Beyond ML, I'm proficient in full-stack web development with Django and Flask, and I've demonstrated 
                my algorithmic skills by solving <span className="text-white font-medium">250+ DSA problems</span> on 
                LeetCode with a 100-day streak.
              </p>
            </div>

            {/* Location & Status */}
            <div className="flex flex-wrap items-center gap-6 mt-8 pt-8 border-t border-slate-800">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Durgapur, West Bengal, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-green-400">Available for internships</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}