"use client"

import Image from "next/image"
import Link from "next/link"
import { CloudIcon, Gauge, Cpu, Award, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { typography } from "@/lib/typography"
import { assetPath } from "@/lib/asset-path"

const impacts = [
  {
    icon: CloudIcon,
    metric: "40%",
    label: "Cost Reduction"
  },
  {
    icon: Gauge,
    metric: "200+ hours",
    label: "Monthly Efficiency Gain"
  },
  {
    icon: Cpu,
    metric: "15 Countries",
    label: "AI Integration"
  }
]

const AboutTeaser = () => {
  return (
    <section className="w-full">
      <div className="grid lg:grid-cols-[280px,1fr] gap-6 lg:gap-10 items-center">
        {/* Left - Compact profile image */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-[280px] mx-auto lg:mx-0"
        >
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4]">
            <Image
              src={assetPath("/images/TD.jpeg")}
              alt="Tanja Drefke, CEO and Founder"
              width={280}
              height={373}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 bg-white rounded-lg shadow-md px-2.5 py-2 border border-gray-100 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#b48a98] shrink-0" />
            <span className="text-sm font-medium text-gray-900">25+ Years</span>
          </div>
        </motion.div>

        {/* Right - Short teaser + CTA */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-5"
        >
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className={`text-[#b48a98] ${typography.label.medium} uppercase tracking-wide`}
            >
              About Our Leadership
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              className={`${typography.h3} text-gray-900 mt-1 mb-2`}
            >
              Leadership You Can Trust
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              className={`text-gray-600 ${typography.body.medium} max-w-xl`}
            >
              Over 25 years of driving global IT transformation. Tanja Drefke leads programs across industries and continents — turning complexity into streamlined, scalable solutions.
            </motion.p>
          </div>

          {/* Compact impact row */}
          <div className="flex flex-wrap gap-3">
            {impacts.map((impact, index) => {
              const Icon = impact.icon
              return (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-gray-100 text-sm"
                >
                  <Icon className="w-4 h-4 text-[#b48a98] shrink-0" />
                  <span className="font-semibold text-gray-900">{impact.metric}</span>
                  <span className="text-gray-600">{impact.label}</span>
                </div>
              )
            })}
          </div>

          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-[#b48a98] font-semibold hover:text-[#996475] transition-colors"
          >
            Learn more about our leadership
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutTeaser
