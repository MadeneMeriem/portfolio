'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'
import SectionHeader from './SectionHeader'

export default function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'm.madene@esi-sba.dz',
      href: 'mailto:m.madene@esi-sba.dz',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+213 55 83 36 653',
      href: 'tel:+213558336653',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tiaret, Algeria',
      href: '#',
    },
  ]

  const socials = [
    {
      text: 'Gh',
      label: 'GitHub',
      href: 'https://github.com/MadeneMeriem',
    },
    {
      text: 'Ln',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/meriem-madene-83309a282/',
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
      <SectionHeader title="Get in Touch" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {contactMethods.map((method, index) => {
          const Icon = method.icon
          return (
            <motion.a
              key={index}
              variants={itemVariants}
              href={method.href}
              className="p-6 md:p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg dark:hover:shadow-xl transition-all group"
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg group-hover:bg-amber-100 dark:group-hover:bg-amber-900 transition-colors">
                  <Icon size={24} className="text-amber-800 dark:text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{method.label}</p>
                  <p className="font-semibold text-gray-900 dark:text-white mt-1">{method.value}</p>
                </div>
              </div>
            </motion.a>
          )
        })}
      </div>

      <div className="pt-8 border-t border-gray-200 dark:border-gray-800">
        <h3 className="font-playfair text-lg font-bold text-gray-900 dark:text-white mb-4">
          Connect on Social Media
        </h3>
        <div className="flex gap-4">
          {socials.map((social, index) => {
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg dark:hover:shadow-xl transition-all flex items-center justify-center font-bold text-lg text-gray-700 dark:text-gray-400 hover:text-amber-800 dark:hover:text-amber-600"
              >
                {social.text}
              </motion.a>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
