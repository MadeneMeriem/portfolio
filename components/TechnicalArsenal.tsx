'use client'

import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'

export default function TechnicalArsenal() {
  const categories = [
    {
      title: 'Security Tools',
      skills: ['Wireshark', 'Burp Suite', 'OWASP ZAP', 'Autopsy', 'FTK Imager', 'Volatility', 'CyberChef', 'Ghidra', 'YARA', 'Elasticsearch', 'Kibana', 'VirusTotal', 'AnyRun', 'Hydra', 'ModSecurity', 'Zeek', 'tcpdump'],
    },
    {
      title: 'Malware Analysis',
      skills: ['Static Analysis', 'Dynamic Analysis', 'Behavioral Analysis', 'Memory Analysis', 'Network Analysis'],
    },
    {
      title: 'Programming',
      skills: ['Python', 'Bash', 'C', 'SQL'],
    },
    {
      title: 'DevOps & Cloud',
      skills: ['Docker', 'Kubernetes', 'Git', 'Jenkins', 'Openstack', 'Microstack'],
    },
    {
      title: 'Backend & Databases',
      skills: ['Laravel', 'PostgreSQL', 'MySQL', 'MongoDB', 'Cassandra', 'Neo4j', 'Firebase', 'OLAP', 'NoSQL'],
    },
    {
      title: 'Operating Systems',
      skills: ['Kali Linux', 'Ubuntu', 'Windows'],
    },
    {
      title: 'Threat Intelligence & Expertise',
      skills: ['IOC Analysis', 'Malware Intelligence', 'MITRE ATT&CK', 'Attack Surface Analysis'],
    },
    {
      title: 'Security Concepts',
      skills: ['DFIR', 'Vulnerability Assessment', 'SIEM', 'IDS/IPS', 'Cryptography', 'Risk Management', 'Security Governance'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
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
      className="py-8 lg:py-12"
    >
      <SectionHeader title="Technical Arsenal" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="space-y-3"
          >
            <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs md:text-sm font-medium rounded hover:border-amber-800 dark:hover:border-amber-600 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
