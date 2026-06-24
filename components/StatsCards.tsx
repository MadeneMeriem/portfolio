'use client'

import { motion } from 'framer-motion'
import { Trophy, Shield, Code, Sparkles } from 'lucide-react'
import SectionHeader from './SectionHeader'

export default function StatsCards() {
  const stats = [
    { label: 'Digital Forensics', description: 'DFIR & Incident Response', icon: Shield },
    { label: 'Blue Team', description: 'Detection & Investigation', icon: Code },
    { label: 'Networking', description: 'Security & Infrastructure', icon: Trophy },
    { label: 'Threat Intelligence', description: 'Gathering & Analysis Intelligence', icon: Sparkles },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="py-12 lg:py-20"
    >
      <SectionHeader title="Highlights" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 md:p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg dark:hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 md:p-4 bg-gray-100 dark:bg-gray-800 rounded-lg flex-shrink-0">
                  <Icon size={28} className="text-amber-800 dark:text-amber-600" />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stat.label}</div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base mt-2">{stat.description}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
