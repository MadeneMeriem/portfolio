'use client'

import { motion } from 'framer-motion'
import { Download, ArrowRight } from 'lucide-react'
import CircularFrame from './CircularFrame'

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 lg:py-20"
    >
      {/* Left Column - Text Content */}
      <div className="space-y-8 order-2 lg:order-1">
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide w-fit"
        >
          Cybersecurity Student • Higher School of Computer Science
        </motion.div>

        {/* Main Title */}
        <motion.div variants={itemVariants} className="space-y-2">
          <h1 className="font-playfair text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
            Meriem <span className="text-amber-800">Madene</span>
          </h1>
          <div className="h-1 w-16 bg-amber-800" />
          <p className="text-lg text-gray-700 dark:text-gray-300 font-medium">
            Blue team • DFIR • Cybersecurity
          </p>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} className="space-y-4">
          <p className="text-base lg:text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-semibold">
            I'm a cybersecurity final-year student at the Higher School of Computer Science (08-05-1945, Algeria) with expected graduation in 2027.
          </p>
          <p className="text-base lg:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Passionate about DFIR, Blue team operations, threat intelligence, and building secure systems. Currently seeking internship/research opportunities for my final-year project.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-6">
          <a
            href="#projects"
            className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white rounded-lg font-medium text-center transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
          >
            View My Work
            <ArrowRight size={18} />
          </a>
          <a
            href="https://drive.google.com/file/d/1FLbeC1CwqqIBbxrvIAc1Chv85ZNhydkU/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg font-medium text-center transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Download size={18} />
            Download CV
          </a>
        </motion.div>
      </div>

      {/* Right Column - Circular Frame */}
      <motion.div variants={itemVariants} className="order-1 lg:order-2 flex justify-center lg:justify-end">
        <CircularFrame />
      </motion.div>
    </motion.div>
  )
}
