'use client'

import { motion } from 'framer-motion'
import { Award, Target, Zap, Briefcase } from 'lucide-react'
import SectionHeader from './SectionHeader'

export default function CTFJourney() {
  const platforms = [
    {
      name: 'CyberDefenders',
      description: '40+ Challenges',
      details: 'DFIR • Network • IR',
    },
    {
      name: 'Hack The Box',
      description: '75+ Machines',
      details: 'Privilege Escalation',
    },
    {
      name: 'TryHackMe',
      description: '100+ Rooms',
      details: 'Linux • Web • Blue Team',
    },
    {
      name: 'Competitions',
      description: 'Top 20%',
      details: 'Various CTFs',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="py-12 lg:py-20"
    >
      <SectionHeader title="CTF Journey" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {platforms.map((platform, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-6 md:p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg dark:hover:shadow-xl transition-all"
          >
            <h3 className="font-playfair text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              {platform.name}
            </h3>
            <p className="text-amber-800 dark:text-amber-600 font-semibold mt-3 text-base md:text-lg">
              {platform.description}
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base mt-3">
              {platform.details}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
