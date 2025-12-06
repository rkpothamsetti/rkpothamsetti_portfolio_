import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, Award, Trophy, Users, Calendar,
  Code2, Flame, Medal, Sparkles
} from 'lucide-react';

const timelineItems = [
  {
    year: '2023 - Present',
    title: 'B.Tech in Electrical Engineering',
    organization: 'NIT Durgapur',
    description: 'Pursuing undergraduate degree with CGPA 8.56/10. Focusing on AI/ML alongside core electrical courses.',
    icon: GraduationCap,
    type: 'education',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    year: '2023 - Present',
    title: 'Junior Coordinator',
    organization: 'IEEE Student Branch, NIT Durgapur',
    description: 'Led 3+ ML-based internal projects and designed promotional graphics for outreach activities.',
    icon: Users,
    type: 'leadership',
    color: 'from-purple-500 to-pink-500',
  },
  {
    year: '2025',
    title: 'LeetCode 100 Days Badge',
    organization: 'LeetCode',
    description: 'Solved 250+ DSA problems over 100 consecutive days, demonstrating consistency and algorithmic proficiency.',
    icon: Flame,
    type: 'achievement',
    color: 'from-orange-500 to-amber-500',
  },
  {
    year: '2025',
    title: 'Oracle Cloud AI Foundations Associate',
    organization: 'Oracle',
    description: 'Certified in Oracle Cloud Infrastructure 2025 AI Foundations, validating cloud AI expertise.',
    icon: Award,
    type: 'certification',
    color: 'from-red-500 to-rose-500',
  },
  {
    year: '2025',
    title: 'Data Science & ML Fundamentals',
    organization: 'Udemy',
    description: 'Completed comprehensive certification covering machine learning algorithms and data science practices.',
    icon: Medal,
    type: 'certification',
    color: 'from-emerald-500 to-green-500',
  },
  {
    year: '2024',
    title: 'Event Organizer',
    organization: 'IEEE SB NIT Durgapur',
    description: 'Co-organized 5+ technical events, improving operational efficiency and engaging 200+ participants.',
    icon: Trophy,
    type: 'leadership',
    color: 'from-violet-500 to-purple-500',
  },
];

export default function Journey() {
  return (
    <section id="journey" className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 text-blue-400 font-semibold tracking-wider uppercase text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            My Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education & Achievements
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A timeline of my academic journey, certifications, and leadership experiences
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block" />

          <div className="space-y-12">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className={`inline-block bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors ${
                    index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'
                  }`}>
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${item.color} text-white mb-3`}>
                      <Calendar className="w-3 h-3" />
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-blue-400 font-medium mb-3">{item.organization}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Empty Space for Alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Extra Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Beyond Academics</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              '🏏 Inter-Hall Cricket',
              '🏃 6km Marathon Finisher',
              '🎯 University Treasure Hunt',
              '🎨 Graphic Design',
            ].map((activity) => (
              <span
                key={activity}
                className="px-5 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-300 hover:border-blue-500/50 hover:text-blue-400 transition-colors"
              >
                {activity}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}