import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import ClientLayout from "@/components/client-layout"
import ErrorBoundary from "@/components/error-boundary"
import CookieBanner from "@/components/cookie-banner"
import { JsonLd } from "@/components/seo/json-ld"
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"] })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tanjadrefkeconsult.com"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tanja Drefke Consult | Enterprise Transformation & Strategy",
    template: "%s | Tanja Drefke Consult",
  },
  description:
    "From strategy to AI-enabled go-live. Master complexity, accelerate value, scale with confidence. Enterprise transformation consulting with 25+ years of experience.",
  keywords: [
    "enterprise transformation",
    "digital transformation consulting",
    "change management",
    "IT strategy",
    "transformation consulting",
    "Tanja Drefke",
    "4D framework",
    "ServiceNow",
    "governance",
  ],
  authors: [{ name: "Tanja Drefke Consult", url: siteUrl }],
  creator: "Tanja Drefke Consult",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Tanja Drefke Consult",
    title: "Tanja Drefke Consult | Enterprise Transformation & Strategy",
    description:
      "From strategy to AI-enabled go-live. Master complexity, accelerate value, scale with confidence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanja Drefke Consult | Enterprise Transformation & Strategy",
    description:
      "From strategy to AI-enabled go-live. Master complexity, accelerate value, scale with confidence.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-pearl antialiased`}>
        <JsonLd />
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange={true}
          >
            <ClientLayout>
              <div className="flex min-h-screen flex-col">
                <Header />
                <main className="flex-1">
                  <ErrorBoundary>
                    {children}
                  </ErrorBoundary>
                </main>
                <Footer />
              </div>
            </ClientLayout>
            <CookieBanner />
          </ThemeProvider>
        </ErrorBoundary>
        <Analytics />
      </body>
    </html>
  )
}
