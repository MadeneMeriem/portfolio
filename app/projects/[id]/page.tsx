'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Code, Calendar, Users } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProjectPage() {
  const params = useParams()
  const projectId = params.id as string

  const projectsData: Record<string, any> = {
    ataree: {
      title: 'KShield',
      subtitle: 'Kernel Threat Detection SIEM',
      year: 'April 2026',
      team: 'University Project',
      description: 'eBPF and LSM-based Linux security platform for real-time kernel telemetry, alerting, and detector-driven response.',
      fullDescription: 'Ataree is a manager/agent platform inspired by Tracee. The agent captures kernel events with eBPF and LSM enforcement, while the manager stores raw events, evaluates detectors, and presents alerts in a dashboard.',
      features: [
        'Real-time execve, file access, ptrace, module load, and socket telemetry',
        'LSM enforcement for outbound connect and bind blocking',
        'Detector engine with TOML-based rules',
        'HTTP JSON event transport and SQLite storage',
        'Dashboard for fleet health, raw events, and alerts',
      ],
      technologies: ['eBPF', 'C', 'Go', 'Python', 'Linux', 'LSM', 'SQLite'],
      github: 'https://github.com/chamsuu/KShield',
      keyAchievements: [
        'Built a kernel-level security monitor with real-time alerts',
        'Delivered agent/manager architecture with policy enforcement',
        'Enabled detector authoring using TOML rules',
      ],
    },
    wormlocker: {
      title: 'WormLocker 2.0',
      subtitle: 'Ransomware Analysis & Incident Response',
      year: 'November 2025',
      team: 'University Project',
      description: 'Ransomware analysis of WormLocker 2.0 with sandboxed forensic investigation, memory and disk analysis, and incident response reporting.',
      fullDescription: 'WormLocker 2.0 is a full malware analysis and incident response project. The work includes static and dynamic analysis, forensic timelines, IOC extraction, and recovery recommendations from an isolated VM environment.',
      features: [
        'Static and behavioral malware analysis',
        'Memory forensics with Volatility 3',
        'Disk investigation with Autopsy',
        'Incident response documentation and recovery plan',
        'IOC extraction for files, registry, and commands',
      ],
      technologies: ['Volatility 3', 'Autopsy', 'dnSpy', 'YARA', 'Elasticsearch', 'Kibana', 'Windows'],
      github: 'https://github.com/MadeneMeriem/wormlocker',
      keyAchievements: [
        'Documented ransomware attack flow and IOCs',
        'Reconstructed incident timeline from volatile data',
        'Produced actionable response recommendations',
      ],
    },
    'persistence-detection': {
      title: 'Linux Persistence Detection',
      subtitle: 'Linux Persistence Detection Tool',
      year: 'June 2026',
      team: 'Personal Project',
      description: 'Tool to detect Linux persistence mechanisms by scanning cron jobs, scheduled tasks, and startup services, with report generation and dashboard support.',
      fullDescription: 'A Linux persistence detection utility that scans common persistence locations, identifies suspicious entries, and exports structured findings in JSON. It is designed for use in labs and security assessments.',
      features: [
        'Scans cron, systemd, startup, and SSH persistence paths',
        'Generates JSON reports for findings',
        'Supports CSV and PDF export workflows',
        'Includes a live dashboard for investigation',
      ],
      technologies: ['Python', 'Bash', 'Linux', 'JSON Reports', 'Security'],
      github: 'https://github.com/MadeneMeriem/persistence-detection-tool',
      keyAchievements: [
        'Delivered a practical persistence detection workflow',
        'Designed a clear reporting format for analysts',
      ],
    },
    'windows-registry': {
      title: 'Windows Registry Analysis',
      subtitle: 'Malicious Activity Investigation',
      year: 'June 2026',
      team: 'Personal Project',
      description: 'Windows registry analysis using Volatility to identify suspicious modifications and reconstruct malware activity timelines.',
      fullDescription: 'This project focuses on analyzing Windows registry hives extracted from memory to detect malicious persistence, suspicious autoruns, and user activity related to an infection.',
      features: [
        'Analyzes Windows registry hives from memory images',
        'Identifies suspicious Run and autorun entries',
        'Reconstructs user activity timelines',
        'Supports registry forensic investigation workflows',
      ],
      technologies: ['Volatility 3', 'Windows Registry', 'DFIR', 'Memory Forensics'],
      github: 'https://github.com/MadeneMeriem/analyzing-windows-registry-for-evidence',
      keyAchievements: [
        'Found malicious registry persistence and cleanup artifacts',
        'Reconstructed infection timeline from registry evidence',
      ],
    },
    'malware-analysis-pipeline': {
      title: 'Malware Analysis Automation Pipeline',
      subtitle: 'Static Analysis & Reporting Service',
      year: '2026',
      team: 'Personal Project',
      description: 'A backend service that takes a PE sample and runs it through a full static analysis pipeline with YARA, FLOSS, and capa, plus VirusTotal lookup.',
      fullDescription: 'A backend service that takes a PE sample (.exe/.dll) and runs it through a full static analysis pipeline: PE parsing, YARA scanning, string extraction (FLOSS), capability detection (capa), and a VirusTotal hash lookup. Outputs a JSON summary and a detailed PDF report.',
      features: [
        'PE structure analysis (sections, entropy, imports, hashes)',
        'YARA matching with custom rules',
        'String extraction with FLOSS (plain and obfuscated)',
        'Capability detection with capa (MITRE ATT&CK mapping)',
        'Reputation checks via VirusTotal API',
        'Automated PDF report and JSON summary generation',
      ],
      technologies: ['FastAPI', 'Python', 'YARA', 'FLOSS', 'capa', 'VirusTotal API', 'Docker'],
      github: 'https://github.com/MadeneMeriem/malware-analysis-pipline-automation',
      keyAchievements: [
        'Integrated industry-standard malware analysis tools into an automated pipeline',
        'Built a standalone CLI and REST API with Docker support',
        'Implemented comprehensive PDF reporting for analysis results',
      ],
    },
    'windows-artifact-timeline': {
      title: 'Windows Artifact Timeline',
      subtitle: 'Forensic Artifact Correlation Tool',
      year: '2026',
      team: 'Personal Project',
      description: 'A tool that reads Windows forensic artifacts — MFT, EVTX, Prefetch, Registry — and correlates them into one timeline of what happened on a machine.',
      fullDescription: 'A backend forensic pipeline and web UI that parses MFT, EVTX, Prefetch, and Registry artifacts into a common event format. It stores events in SQLite, deduplicates cross-artifact entries, tags events with MITRE ATT&CK technique IDs based on heuristics, and clusters related events into incident threads.',
      features: [
        'Parses $MFT, NTUSER.DAT, .evtx, and .pf files',
        'Cross-artifact deduplication and MITRE ATT&CK tagging',
        'Live progress tracking for bulk KAPE folder uploads',
        'Interactive timeline visualization in the web UI',
        'Event clustering into incident threads'
      ],
      technologies: ['Python 3.13', 'Flask', 'SQLite', 'analyzeMFT', 'python-evtx', 'python-registry', 'libscca-python', 'vis-timeline.js', 'pytest'],
      github: 'https://github.com/MadeneMeriem/windows-artifact-timeline',
      keyAchievements: [
        'Automated the correlation of disparate Windows forensic artifacts',
        'Implemented heuristics for MITRE ATT&CK tagging',
        'Built a 41-test suite for parsers, storage, and API validation'
      ],
    },
  }

  const project = projectsData[projectId]

  if (!project) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Project Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The project you're looking for doesn't exist.
          </p>
          <Link
            href="/#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white rounded-lg font-medium transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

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
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Navigation Bar */}
      <nav className="border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white dark:bg-gray-950 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-playfair text-2xl font-bold text-gray-900 dark:text-white">
            Meriem
          </Link>
          <Link href="/#projects" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-amber-800 dark:hover:text-amber-600 transition-colors">
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-12 lg:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
        >
          {/* Project Header */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wide">
              Project Details
            </div>
            <h1 className="font-playfair text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              {project.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">{project.subtitle}</p>
          </motion.div>

          {/* Project Meta */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg"
          >
            <div>
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-600 mb-2">
                <Calendar size={18} />
                <span className="font-medium">Year</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400">{project.year}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-600 mb-2">
                <Users size={18} />
                <span className="font-medium">Team</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400">{project.team}</p>
            </div>
            <div className="flex gap-4 items-start">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white rounded-lg font-medium transition-colors"
                >
                  <Code size={18} />
                  GitHub
                </a>
              )}
            </div>
          </motion.div>

          {/* Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Overview
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.fullDescription}
              </p>
            </div>
          </motion.div>

          {/* Key Features */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white">
              Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-800 dark:bg-amber-600 mt-2 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Technologies */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-medium rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Key Achievements */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 dark:text-white">
              Key Achievements
            </h2>
            <div className="space-y-3">
              {project.keyAchievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-lg"
                >
                  <span className="text-amber-800 dark:text-amber-600 font-bold flex-shrink-0">✓</span>
                  <p className="text-gray-700 dark:text-gray-300">{achievement}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-8 border-t border-gray-200 dark:border-gray-800"
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white rounded-lg font-medium transition-colors"
            >
              <Code size={20} />
              View on GitHub
            </a>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg font-medium transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Projects
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
