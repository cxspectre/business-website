import type { Metadata } from "next"
import { Mail, MapPin, Clock, MessageSquare, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Tanja Drefke Consult. Senior expertise, 1–2 business day response. Based in Europe, working globally. Start your transformation conversation.",
  openGraph: {
    title: "Contact | Tanja Drefke Consult",
    description: "Contact us for enterprise transformation consulting. Quick response, senior expertise.",
  },
}

const expectations = [
  {
    icon: Clock,
    title: "Quick Response",
    description: "We respond within 1–2 business days"
  },
  {
    icon: MessageSquare,
    title: "Senior Expertise",
    description: "Direct contact with senior consultants — no sales reps"
  },
  {
    icon: MapPin,
    title: "Global Reach",
    description: "Based in Europe, working globally"
  }
]

export default function Contact() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-16 sm:pt-44 lg:pt-48 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Let's Start Your{" "}
              <span className="text-[#b48a98]">Transformation</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Whether you're exploring ideas or already deep in a change journey — we're here to help.
              Reach out, and let's navigate complexity together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact details – front and center */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Get in touch
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <a
              href="mailto:info@td-consult.info"
              className="flex items-center gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:border-[#b48a98]/30 hover:bg-[#b48a98]/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#b48a98]/10 flex items-center justify-center shrink-0 group-hover:bg-[#b48a98]/15 transition-colors">
                <Mail className="w-6 h-6 text-[#b48a98]" />
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-500 mb-0.5">Email</span>
                <span className="text-gray-900 font-semibold group-hover:text-[#b48a98] transition-colors">
                  info@td-consult.info
                </span>
              </div>
            </a>
            <a
              href="tel:+31615544111"
              className="flex items-center gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50/50 hover:border-[#b48a98]/30 hover:bg-[#b48a98]/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#b48a98]/10 flex items-center justify-center shrink-0 group-hover:bg-[#b48a98]/15 transition-colors">
                <Phone className="w-6 h-6 text-[#b48a98]" />
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-500 mb-0.5">Phone</span>
                <span className="text-gray-900 font-semibold group-hover:text-[#b48a98] transition-colors">
                  +31 6 15 54 41 11
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* What to expect – horizontal cards */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-10 text-center">
            When you reach out, you can expect...
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {expectations.map((exp) => {
              const Icon = exp.icon
              return (
                <div
                  key={exp.title}
                  className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-[#b48a98]/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#b48a98]/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#b48a98]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{exp.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-gray-50/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <figure className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <blockquote className="text-gray-700 text-lg leading-relaxed mb-4">
              "TDC doesn't just help you transform — they help you understand why you're transforming. That clarity changed everything."
            </blockquote>
            <figcaption className="text-sm">
              <span className="font-medium text-gray-900">CTO</span>
              <span className="text-gray-500"> · Global Enterprise Client</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </main>
  )
}
