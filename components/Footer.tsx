'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.footer
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="border-t border-gray-200 dark:border-gray-800 mt-20 py-12 lg:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 md:space-y-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* About */}
          <div>
            <h3 className="font-playfair font-bold text-gray-900 dark:text-white mb-4">About</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Cybersecurity engineering student passionate about Digital Forensics, Incident Response, and Blue Team operations. Focused on building secure systems and defending against threats.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-playfair font-bold text-gray-900 dark:text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/MadeneMeriem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-amber-800 dark:hover:text-amber-600 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/meriem-madene"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-amber-800 dark:hover:text-amber-600 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:m.madene@esi-sba.dz"
                  className="text-gray-600 dark:text-gray-400 hover:text-amber-800 dark:hover:text-amber-600 transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 md:pt-12 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600 dark:text-gray-400 gap-4">
            <p>{'\u00A9'} 2026 Meriem Madene. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-amber-800 dark:hover:text-amber-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-amber-800 dark:hover:text-amber-600 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
