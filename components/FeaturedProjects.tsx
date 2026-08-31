'use client'

import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight, Code } from 'lucide-react'
import Link from 'next/link'
import SectionHeader from './SectionHeader'

export default function FeaturedProjects() {
  const projects = [
    {
      id: 'ataree',
      title: 'Ataree',
      subtitle: 'Kernel Threat Detection SIEM',
      description: 'eBPF and LSM-based Linux security platform with a manager/agent model, real-time kernel telemetry, and dashboard alerting.',
      tags: ['eBPF', 'C', 'Go', 'Python', 'Linux', 'LSM'],
      github: 'https://github.com/chamsuu/KShield',
    },
    {
      id: 'wormlocker',
      title: 'WormLocker 2.0',
      subtitle: 'Ransomware Analysis & Incident Response',
      description: 'Full WormLocker 2.0 ransomware investigation with sandboxed forensic analysis, incident response reporting, and IOC discovery.',
      tags: ['Autopsy', 'Volatility', 'YARA', 'Elasticsearch', 'Kibana'],
      github: 'https://github.com/MadeneMeriem/wormlocker',
    },
    {
      id: 'persistence-detection',
      title: 'Linux Persistence Detection',
      subtitle: 'Linux Persistence Detection Tool',
      description: 'Tool for finding suspicious cron, systemd, startup, and SSH persistence patterns with live reporting and dashboard output.',
      tags: ['Python', 'Bash', 'Linux', 'Security', 'Forensics'],
      github: 'https://github.com/MadeneMeriem/persistence-detection-tool',
    },
    {
      id: 'windows-registry',
      title: 'Windows Registry Analysis',
      subtitle: 'Malicious Activity Investigation',
      description: 'Windows registry hive analysis using Volatility to identify suspicious modifications, persistence artifacts, and attack timelines.',
      tags: ['Volatility', 'Windows', 'Registry', 'DFIR'],
      github: 'https://github.com/MadeneMeriem/analyzing-windows-registry-for-evidence',
    },
    {
      id: 'malware-analysis-pipeline',
      title: 'Malware Analysis Automation Pipeline',
      subtitle: 'Static Analysis & Reporting Service',
      description: 'A backend service that takes a PE sample and runs it through a full static analysis pipeline: PE parsing, YARA scanning, string extraction, capability detection, and a VirusTotal hash lookup.',
      tags: ['FastAPI', 'Python', 'YARA', 'FLOSS', 'capa', 'VirusTotal', 'Docker'],
      github: 'https://github.com/MadeneMeriem/malware-analysis-pipline-automation',
    },
    {
      id: 'windows-artifact-timeline',
      title: 'Windows Artifact Timeline',
      subtitle: 'Forensic Artifact Correlation Tool',
      description: 'A tool that reads Windows forensic artifacts (MFT, EVTX, Prefetch, Registry) and correlates them into a unified timeline with MITRE ATT&CK tagging and IOC enrichment.',
      tags: ['Python', 'Flask', 'SQLite', 'DFIR', 'MFT', 'EVTX'],
      github: 'https://github.com/MadeneMeriem/windows-artifact-timeline',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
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
      <SectionHeader title="Featured Projects" />

      <div className="space-y-8 md:space-y-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:shadow-lg dark:hover:shadow-xl transition-all"
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-amber-800 dark:text-amber-600 text-sm font-medium mt-1">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-2 text-amber-800 dark:text-amber-600 font-medium text-sm hover:gap-3 transition-all"
                >
                  View Project
                  <ArrowRight size={16} />
                </Link>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 font-medium text-sm hover:text-amber-800 dark:hover:text-amber-600 transition-colors"
                  >
                    <Code size={16} />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
