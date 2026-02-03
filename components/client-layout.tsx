"use client"

import { useState } from "react"

interface ClientLayoutProps {
  children: React.ReactNode
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [headerVideoShouldPlay] = useState(true)

  return (
    <div data-header-video-play={headerVideoShouldPlay}>
      {children}
    </div>
  )
} 