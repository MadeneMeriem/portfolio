'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import StatsCards from '@/components/StatsCards'
import FeaturedProjects from '@/components/FeaturedProjects'
import TechnicalArsenal from '@/components/TechnicalArsenal'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300 min-h-screen">
      {/* Navigation */}
      <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Content */}
      <main className="w-full">
        {/* Hero Section */}
        <section id="home" className="pt-12 md:pt-20 pb-12 md:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <HeroSection />
          </div>
        </section>

        {/* Stats / Highlights */}
        <section id="about" className="bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <StatsCards />
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <FeaturedProjects />
          </div>
        </section>

        {/* Technical Arsenal */}
        <section id="skills" className="bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <TechnicalArsenal />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Experience />
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Contact />
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  )
}
