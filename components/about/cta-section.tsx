"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Sparkles, Target } from "lucide-react"
import { typography, getContainerClasses } from "@/lib/typography"

export default function CtaSection() {
  return (
    <section className={`relative ${typography.sectionSpacing.medium} overflow-hidden bg-gradient-to-b from-white to-gray-50`}>
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="absolute top-20 left-20 w-80 h-80 bg-[#b48a98] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#cea7b1] rounded-full blur-3xl" />
      </div>

      <div className={`${getContainerClasses("narrow", "section")} relative z-10 text-center`}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#b48a98]/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-[#b48a98]/20"
        >
          <Sparkles className="w-4 h-4 text-[#b48a98]" />
          <span className="text-[#b48a98] text-sm font-medium">Get in touch</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`${typography.h2} text-gray-900 mb-4`}
        >
          Define Your Transformation Journey
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`text-gray-600 ${typography.subtitle.large} max-w-2xl mx-auto mb-8`}
        >
          Let's start a conversation about transforming your organization with clarity and consequence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 bg-[#5b3c46] hover:bg-[#996475] text-[#f4e4e9] px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Define Your Transformation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 border-2 border-[#b48a98]/30 text-gray-700 px-8 py-4 rounded-full font-semibold hover:bg-[#b48a98]/5 hover:border-[#b48a98] transition-all duration-300"
          >
            Explore Our Services
            <Target className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300 text-[#b48a98]" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
} 