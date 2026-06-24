'use client'

import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

export default function Experience() {
  const experience = [
    {
      organization: 'Ingehack CTF 2026',
      role: 'Top Competitor',
      description: 'Participated in Ingehack competition',
    },
    {
      organization: 'Ingehack CTF 2025',
      role: 'Top Competitor',
      description: 'Participated in Ingehack competition',
    },
    {
      organization: 'Online Hosted CTF',
      role: 'Participant',
      description: 'Competed in various online cybersecurity challenges',
    },
    {
      organization: 'El Djazair CTF',
      role: 'Participant',
      description: 'Competed in national cybersecurity competition',
    },
    {
      organization: 'AlphaCTF',
      role: 'Participant',
      description: 'Security-focused capture the flag competition',
    },
    {
      organization: 'Fennec CTF',
      role: 'Participant',
      description: 'Advanced cybersecurity challenges and competitions',
    },
    {
      organization: 'PwnyCup',
      role: 'Participant',
      description: 'Hacking and penetration testing competition',
    },
    {
      organization: 'Hackini',
      role: 'Participant',
      description: 'Innovation and security-focused hackathon',
    },
    {
      organization: 'GDG ESI-SBA',
      role: 'Member & Organizer',
      description: 'Google Developer Groups community member and event organizer',
    },
    {
      organization: 'Ingeniums',
      role: 'Innovation & Engineering Club Member',
      description: 'Active member of innovation and engineering initiatives',
    },
    {
      organization: 'KodiKos Hackathon',
      role: 'Organizer',
      description: 'Security & Coding event organizer',
    },
    {
      organization: 'Ingeneer Security & AI Competition',
      role: 'Organizer',
      description: 'Competition organizer for security and AI initiatives',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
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
      <SectionHeader title="Experience" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {experience.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-6 md:p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg dark:hover:shadow-xl transition-all"
          >
            <h3 className="font-playfair text-lg font-bold text-gray-900 dark:text-white">
              {item.organization}
            </h3>
            <p className="text-amber-800 dark:text-amber-600 font-semibold text-sm mt-1">
              {item.role}
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
