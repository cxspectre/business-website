"use client"

import { motion } from "framer-motion"
import { Brain, Rocket, CheckCircle2, ArrowRight, Users } from "lucide-react"
import Link from "next/link"

const serviceHighlights = [
  {
    icon: Brain,
    title: "Strategic Advisory",
    description: "Clarity in complexity for confident decisions."
  },
  {
    icon: Rocket,
    title: "Enterprise Execution",
    description: "Built for scale, speed, and measurable results."
  },
  {
    icon: CheckCircle2,
    title: "Proven Impact",
    description: "Transformation that lasts and delivers value."
  },
  {
    icon: Users,
    title: "Change Management",
    description: "Aligning people and systems for real adoption."
  }
]

const ServiceHero = () => {
  return (
    <section
      className="relative w-full min-h-[520px] flex items-center overflow-hidden rounded-[40px] border border-[#cea7b1]/20"
      aria-label="Services Hero Section"
    >
      {/* Distinct gradient background – no homepage image */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#5b3c46] via-[#996475] to-[#b48a98]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#5b3c46]/90 via-transparent to-[#f4e4e9]/80" />
      {/* Subtle pattern for texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px"
        }}
      />

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Main Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-[#f4e4e9] text-xs font-semibold border border-white/20"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Services
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
            >
              Solving What Matters{" "}
              <span className="text-[#ffeef3]">in the Digital Space</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/90 max-w-2xl font-medium"
            >
              From advisory to execution, we help leaders navigate transformation with clarity, consequence, and measurable impact.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                href="#services-detail"
                className="group inline-flex items-center gap-2 bg-white text-[#5b3c46] px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-[#f4e4e9] transition-all duration-300 text-base font-semibold"
              >
                See Our Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Service highlights as cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
            {serviceHighlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.08, duration: 0.5 }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 text-white"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm leading-tight mb-1">{item.title}</div>
                    <div className="text-xs text-white/80 leading-relaxed">{item.description}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceHero 