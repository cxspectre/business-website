import type { Metadata } from "next"
import { Compass, Network, Cpu, ArrowRight, Building2, Timer, Lock } from "lucide-react"
import ServiceHero from "@/components/service-hero"
import ServiceDetail from "@/components/service-detail"
import ServiceProcess from "@/components/service-process"
import SecondaryCta from "@/components/secondary-cta"

export const metadata: Metadata = {
  title: "Services | Enterprise Transformation",
  description:
    "Strategic advisory, cloud & infrastructure, ServiceNow, AI & automation, change management. Enterprise transformation that lasts — from advisory to execution.",
  openGraph: {
    title: "Services | Tanja Drefke Consult",
    description:
      "Enterprise transformation services: strategy, cloud, ITSM, AI, change management. Built for scale and measurable impact.",
  },
}

const credibilityMarkers = [
  { icon: Building2, text: "Enterprise-scale" },
  { icon: Timer, text: "99.99% Uptime" },
  { icon: Lock, text: "Regulatory-Ready" }
]

export default function Services() {
  return (
    <main className="min-h-screen">
      {/* Hero Section Card */}
      <div className="w-full max-w-[98%] mx-auto mt-4 mb-8">
        <div className="overflow-hidden rounded-[40px]">
          <ServiceHero />
        </div>
      </div>
      <ServiceDetail />
      <ServiceProcess />
      <SecondaryCta
        title="Ready to Transform Your Digital Landscape?"
        description="Let's discuss how our services can help you achieve your business goals."
        ctaText="Schedule a Consultation"
        ctaHref="/contact"
      />
    </main>
  )
}
